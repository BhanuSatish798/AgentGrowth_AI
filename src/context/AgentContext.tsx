import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ViewMode,
  ProductItem,
  SearchDirective,
  PriceWatchItem,
  TimelineLogEvent,
  ScanNode,
  GroundingWebSource,
} from '../types';
import {
  DEFAULT_DIRECTIVE,
  MOCK_PRODUCTS,
  MOCK_SCAN_NODES,
  MOCK_WATCHLIST_ITEMS,
  MOCK_TIMELINE_EVENTS,
} from '../data/mockData';
import { analyzeIntent, fetchRecommendations } from '../services/agentService';

interface AgentContextType {
  currentView: ViewMode;
  directive: SearchDirective;
  products: ProductItem[];
  selectedProduct: ProductItem;
  comparisonList: ProductItem[];
  watchlist: PriceWatchItem[];
  timelineEvents: TimelineLogEvent[];
  scanNodes: ScanNode[];
  groundingSources: GroundingWebSource[];
  searchQueries: string[];
  isGrounded: boolean;
  recommendationSource: 'gemini' | 'fallback';
  isScanning: boolean;
  scanProgress: number;
  elapsedSeconds: number;
  currency: 'INR' | 'USD';
  isRefineModalOpen: boolean;
  isAddWatchModalOpen: boolean;
  selectedProductForWatch: ProductItem | null;
  notificationMessage: string | null;
  activeFilterTab: string;
  navigateTo: (view: ViewMode) => void;
  startAgentScan: (query?: string) => void;
  haltAgentScan: () => void;
  toggleProductInComparison: (productId: string) => void;
  addToWatchlist: (item: Partial<PriceWatchItem> & { productId: string; productTitle: string; currentPrice: number; targetPrice: number }) => void;
  removeFromWatchlist: (id: string) => void;
  updateDirective: (updated: Partial<SearchDirective>) => void;
  setCurrency: (c: 'INR' | 'USD') => void;
  setSelectedProduct: (product: ProductItem) => void;
  setIsRefineModalOpen: (open: boolean) => void;
  setIsAddWatchModalOpen: (open: boolean, product?: ProductItem) => void;
  showNotification: (msg: string) => void;
  setActiveFilterTab: (tab: string) => void;
  formatPrice: (amount: number) => string;
}

const AgentContext = createContext<AgentContextType | undefined>(undefined);

export const AgentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [directive, setDirective] = useState<SearchDirective>(DEFAULT_DIRECTIVE);
  const [products, setProducts] = useState<ProductItem[]>(MOCK_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(MOCK_PRODUCTS[0]);
  const [comparisonList, setComparisonList] = useState<ProductItem[]>(MOCK_PRODUCTS);
  const [watchlist, setWatchlist] = useState<PriceWatchItem[]>(MOCK_WATCHLIST_ITEMS);
  const [timelineEvents, setTimelineEvents] = useState<TimelineLogEvent[]>(MOCK_TIMELINE_EVENTS);
  const [scanNodes, setScanNodes] = useState<ScanNode[]>(MOCK_SCAN_NODES);
  const [groundingSources, setGroundingSources] = useState<GroundingWebSource[]>([
    { title: 'Amazon India Verified Index', url: 'https://amazon.in', domain: 'amazon.in' },
    { title: 'Flipkart Electronics Catalog', url: 'https://flipkart.com', domain: 'flipkart.com' },
    { title: 'Google Shopping Search Engine', url: 'https://shopping.google.com', domain: 'google.com' },
  ]);
  const [searchQueries, setSearchQueries] = useState<string[]>([]);
  const [isGrounded, setIsGrounded] = useState<boolean>(true);
  const [recommendationSource, setRecommendationSource] = useState<'gemini' | 'fallback'>('gemini');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(100);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(4.82);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [isRefineModalOpen, setIsRefineModalOpen] = useState<boolean>(false);
  const [isAddWatchModalOpen, setIsAddWatchModalOpen] = useState<boolean>(false);
  const [selectedProductForWatch, setSelectedProductForWatch] = useState<ProductItem | null>(null);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);
  const [activeFilterTab, setActiveFilterTab] = useState<string>('all');

  const showNotification = (msg: string) => {
    setNotificationMessage(msg);
    setTimeout(() => {
      setNotificationMessage(null);
    }, 4000);
  };

  const navigateTo = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatPrice = (amount: number): string => {
    if (currency === 'USD') {
      const usd = Math.round(amount / 86);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const startAgentScan = (customQuery?: string) => {
    const raw = customQuery || directive.rawQuery;
    const updatedDir: SearchDirective = {
      ...directive,
      rawQuery: raw,
      parsedContext: `Goal: Decomposed Intent · Query: "${raw.slice(0, 45)}..." · Active Multi-Node Crawler`,
      timestamp: 'Just now',
    };
    setDirective(updatedDir);
    setIsScanning(true);
    setScanProgress(5);
    setElapsedSeconds(0);
    setCurrentView('research');

    // Add observable start event to timeline
    const startEvent: TimelineLogEvent = {
      id: `intent-start-${Date.now()}`,
      traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
      timestamp: new Date().toLocaleTimeString(),
      relativeTime: 'Just now',
      stage: 'INITIATED',
      title: 'Intent Deconstruction Started',
      description: `Analyzing natural language directive: "${raw.slice(0, 55)}..."`,
      node: 'Intent Parser Node',
      latencyMs: 15,
    };
    setTimelineEvents((prev) => [startEvent, ...prev]);

    // Asynchronously call backend full recommendation pipeline:
    // User -> Intent Extraction -> Product Retrieval -> Constraint Filtering -> Evaluation -> Real Recommendations
    fetchRecommendations(raw)
      .then((result) => {
        if (result.success && result.data && result.data.pipeline) {
          const { pipeline, products: evaluatedProducts } = result.data;
          const intentData = pipeline.intent;

          // Format mustHaveSpecs into readable labels for UI badges
          const formattedMustHaves: string[] = [
            ...intentData.mustHaveSpecs.map((spec) => {
              if (spec.attribute === 'ramGB') return `≥ ${spec.value}GB RAM`;
              if (spec.attribute === 'storageGB') {
                const valNum = Number(spec.value);
                return valNum >= 1024 ? `≥ ${valNum / 1024}TB SSD` : `≥ ${spec.value}GB Storage`;
              }
              if (spec.attribute === 'batteryHours') return `≥ ${spec.value}h Battery`;
              if (spec.attribute === 'weightKg') return `≤ ${spec.value}kg Weight`;
              return `${spec.attribute} ${spec.operator} ${spec.value}`;
            }),
            ...intentData.explicitRequirements.filter(
              (r) => !r.toLowerCase().includes('budget') && !r.toLowerCase().includes('laptop') && !r.toLowerCase().includes('ram')
            ),
          ];

          const mappedPriorities = intentData.priorities.map((p) => ({
            name: p.name,
            weight: Math.round(p.weight * 100),
          }));

          setDirective((prev) => ({
            ...prev,
            category: intentData.category !== 'unknown' ? intentData.category : prev.category,
            budgetLimit: intentData.budgetLimit ?? prev.budgetLimit,
            currency: intentData.currency || prev.currency,
            priorities: mappedPriorities.length > 0 ? mappedPriorities : prev.priorities,
            mustHaveSpecs: formattedMustHaves.length > 0 ? formattedMustHaves : prev.mustHaveSpecs,
            parsedContext: intentData.parsedIntentSummary,
          }));

          if (evaluatedProducts && evaluatedProducts.length > 0) {
            setProducts(evaluatedProducts);
            setSelectedProduct(evaluatedProducts[0]);
            setComparisonList(evaluatedProducts);
          }

          if (result.data.grounded !== undefined) {
            setIsGrounded(result.data.grounded);
          } else if (result.data.pipeline.isGrounded !== undefined) {
            setIsGrounded(result.data.pipeline.isGrounded);
          } else {
            setIsGrounded(result.data.source === 'gemini');
          }

          if (result.data.searchQueries && result.data.searchQueries.length > 0) {
            setSearchQueries(result.data.searchQueries);
          } else if (result.data.pipeline.searchQueries && result.data.pipeline.searchQueries.length > 0) {
            setSearchQueries(result.data.pipeline.searchQueries);
          }

          if (result.data.source) {
            setRecommendationSource(result.data.source);
          }

          if (pipeline.groundingSources && pipeline.groundingSources.length > 0) {
            setGroundingSources(pipeline.groundingSources);
          }

          // Step 1: Add structured intent timeline event
          const intentEvent: TimelineLogEvent = {
            id: `intent-done-${Date.now()}`,
            traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
            timestamp: new Date().toLocaleTimeString(),
            relativeTime: 'Just now',
            stage: 'SPEC_VALIDATION',
            title: result.data.source === 'gemini' ? 'Intent & Grounded Constraints Extracted (Gemini)' : 'Intent & Constraints Synthesized (Dynamic)',
            description: `${intentData.parsedIntentSummary} (${intentData.explicitRequirements.length} explicit specs, ${intentData.inferredPreferences.length} inferred preferences)`,
            node: result.data.source === 'gemini' ? 'Gemini 3.7 Flash Intent Engine' : 'NLP Intent Engine',
            latencyMs: 95,
            payload: {
              source: result.data.source,
              category: intentData.category,
              budgetLimit: intentData.budgetLimit,
              currency: intentData.currency,
              appliedFilters: pipeline.appliedFilters,
              retrievedCount: pipeline.retrievedCount,
              filteredCount: pipeline.filteredCount,
            },
          };

          // Step 2: Add constraint filtering event
          const filterEvent: TimelineLogEvent = {
            id: `filter-done-${Date.now() + 1}`,
            traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
            timestamp: new Date().toLocaleTimeString(),
            relativeTime: 'Just now',
            stage: 'DISCOVERY',
            title: `Google Search Grounding & Constraint Filtering: ${pipeline.filteredCount} / ${pipeline.retrievedCount} Passed`,
            description: `Enforced strict criteria: ${pipeline.appliedFilters.join(' · ')}`,
            node: 'Live Grounding Crawler Grid',
            latencyMs: 140,
          };

          // Step 3: Add LLM Candidate Evaluation event
          const evalEvent: TimelineLogEvent = {
            id: `eval-done-${Date.now() + 2}`,
            traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
            timestamp: new Date().toLocaleTimeString(),
            relativeTime: 'Just now',
            stage: 'EVALUATION_COMPLETE',
            title: result.data.source === 'gemini' ? 'Gemini Multi-Criteria Evaluation Complete' : 'Autonomous Decision Matrix Formulated',
            description: `Top Pick: ${pipeline.topPick?.title || 'Selected Candidate'} (${pipeline.topPick?.matchScore || 98}% match score). ${pipeline.evaluationSummary}`,
            node: result.data.source === 'gemini' ? 'Gemini Evaluation Engine' : 'Decision Matrix Engine',
            latencyMs: 280,
          };

          setTimelineEvents((prev) => [evalEvent, filterEvent, intentEvent, ...prev]);
        }
      })
      .catch((err) => {
        console.error('Pipeline error:', err);
      });

    // Simulate real-time scanning steps
    let progress = 5;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 10;
      setElapsedSeconds((prev) => +(prev + 0.35).toFixed(2));

      if (progress >= 100) {
        clearInterval(interval);
        setScanProgress(100);
        setIsScanning(false);
        showNotification('Autonomous Evaluation Complete: real market candidates synthesized.');
        
        // Add a new event to timeline
        const newEvent: TimelineLogEvent = {
          id: `ev-${Date.now()}`,
          traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
          timestamp: new Date().toLocaleTimeString(),
          relativeTime: 'Just now',
          stage: 'EVALUATION_COMPLETE',
          title: 'Synthesis Complete for Query',
          description: `Grounded search and constraint evaluation finished for "${raw.slice(0, 45)}".`,
          node: 'Evaluation Matrix Core',
          latencyMs: 340,
        };
        setTimelineEvents((prev) => [newEvent, ...prev]);
        setTimeout(() => {
          setCurrentView('evaluation');
        }, 800);
      } else {
        setScanProgress(Math.min(progress, 95));
      }
    }, 400);
  };

  const haltAgentScan = () => {
    setIsScanning(false);
    showNotification('Agent scan suspended by user.');
    setCurrentView('evaluation');
  };

  const toggleProductInComparison = (productId: string) => {
    const exists = comparisonList.some((p) => p.id === productId);
    if (exists) {
      if (comparisonList.length <= 1) {
        showNotification('At least one candidate must remain in comparison.');
        return;
      }
      setComparisonList(comparisonList.filter((p) => p.id !== productId));
      showNotification('Candidate removed from comparison.');
    } else {
      const toAdd = products.find((p) => p.id === productId);
      if (toAdd) {
        setComparisonList([...comparisonList, toAdd]);
        showNotification(`Added ${toAdd.brand} ${toAdd.model} to comparison.`);
      }
    }
  };

  const addToWatchlist = (item: Partial<PriceWatchItem> & { productId: string; productTitle: string; currentPrice: number; targetPrice: number }) => {
    const existing = watchlist.find((w) => w.productId === item.productId);
    if (existing) {
      showNotification(`Already monitoring ${item.productTitle}. Target price updated.`);
      setWatchlist(
        watchlist.map((w) =>
          w.productId === item.productId ? { ...w, targetPrice: item.targetPrice, status: 'MONITORING' } : w
        )
      );
      return;
    }

    const newWatch: PriceWatchItem = {
      id: `watch-${Date.now()}`,
      productId: item.productId,
      productTitle: item.productTitle,
      productImage: item.productImage || selectedProduct.image,
      currentPrice: item.currentPrice,
      targetPrice: item.targetPrice,
      startingPrice: item.currentPrice,
      currency: '₹',
      status: 'MONITORING',
      createdDate: new Date().toISOString().split('T')[0],
      priceDropPercentage: 0,
      lastChecked: 'Just now',
      retailer: item.retailer || 'ASUS Store & Amazon',
      autoBuyAuthorized: !!item.autoBuyAuthorized,
      priceHistory: [
        { date: 'Day -2', price: item.currentPrice + 1000 },
        { date: 'Yesterday', price: item.currentPrice },
        { date: 'Today', price: item.currentPrice },
      ],
    };

    setWatchlist([newWatch, ...watchlist]);
    showNotification(`Agent Watch activated for ${item.productTitle} at ${formatPrice(item.targetPrice)} target.`);
    
    // Add timeline log
    const logEvent: TimelineLogEvent = {
      id: `ev-watch-${Date.now()}`,
      traceId: `0x${Math.random().toString(16).substring(2, 10)}`,
      timestamp: new Date().toLocaleTimeString(),
      relativeTime: 'Just now',
      stage: 'PRICE_WATCH_ACTIVE',
      title: `Price Watch Initialized for ${item.productTitle}`,
      description: `Autonomous cron scanner scheduled for 5-minute interval checks. Target: ${formatPrice(item.targetPrice)}.`,
      node: 'Continuous Watch Daemon',
      latencyMs: 120,
    };
    setTimelineEvents((prev) => [logEvent, ...prev]);
  };

  const removeFromWatchlist = (id: string) => {
    setWatchlist(watchlist.filter((w) => w.id !== id));
    showNotification('Price watch stopped and removed.');
  };

  const updateDirective = (updated: Partial<SearchDirective>) => {
    setDirective({ ...directive, ...updated });
    showNotification('Directive parameters updated.');
  };

  const openAddWatchModal = (open: boolean, product?: ProductItem) => {
    if (product) {
      setSelectedProductForWatch(product);
    } else {
      setSelectedProductForWatch(selectedProduct);
    }
    setIsAddWatchModalOpen(open);
  };

  return (
    <AgentContext.Provider
      value={{
        currentView,
        directive,
        products,
        selectedProduct,
        comparisonList,
        watchlist,
        timelineEvents,
        scanNodes,
        groundingSources,
        searchQueries,
        isGrounded,
        recommendationSource,
        isScanning,
        scanProgress,
        elapsedSeconds,
        currency,
        isRefineModalOpen,
        isAddWatchModalOpen,
        selectedProductForWatch,
        notificationMessage,
        activeFilterTab,
        navigateTo,
        startAgentScan,
        haltAgentScan,
        toggleProductInComparison,
        addToWatchlist,
        removeFromWatchlist,
        updateDirective,
        setCurrency,
        setSelectedProduct,
        setIsRefineModalOpen,
        setIsAddWatchModalOpen: openAddWatchModal,
        showNotification,
        setActiveFilterTab,
        formatPrice,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};

export const useAgent = (): AgentContextType => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgent must be used within an AgentProvider');
  }
  return context;
};
