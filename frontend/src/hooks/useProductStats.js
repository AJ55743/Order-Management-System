import { useMemo } from 'react';
function useProductStats(products) {
  const stats = useMemo(() => {
    if (!products || products.length === 0) {
      return { totalValue: 0, avgPrice: 0, lowStockCount: 0, totalProducts: 0 };
    }
    const totalValue = products.reduce(
      (sum, p) => sum + parseFloat(p.price) * p.stock_quantity, 0
    );
    const avgPrice = products.reduce(
      (sum, p) => sum + parseFloat(p.price), 0
    ) / products.length;
    const lowStockCount = products.filter((p) => p.stock_quantity <= 5).length;
    return {
      totalValue:    parseFloat(totalValue.toFixed(2)),
      avgPrice:      parseFloat(avgPrice.toFixed(2)),
      lowStockCount,
      totalProducts: products.length,
    };
  }, [products]); 
  return stats;
}
export default useProductStats;
