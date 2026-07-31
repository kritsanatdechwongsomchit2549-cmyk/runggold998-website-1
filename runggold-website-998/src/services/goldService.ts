export interface GoldPriceData {
  status: string;
  response: {
    update_date: string;
    update_time: string;
    price: {
      gold: {
        buy: string;
        sell: string;
      };
      gold_bar: {
        buy: string;
        sell: string;
      };
    };
  };
}

export interface ProcessedGoldPrices {
  goldBar: { buy: string; sell: string };
  goldOrnament: { buy: string; sell: string };
  gold18k: string;
  gold14k: string;
  gold9k: string;
  updateTime: string;
}

export const fetchGoldPrices = async (): Promise<ProcessedGoldPrices> => {
  try {
    const response = await fetch('https://api.chnwt.dev/thai-gold-api/latest');
    if (!response.ok) {
      throw new Error('Failed to fetch gold prices');
    }
    const data: any = await response.json();
    
    if (data.status !== 'success') {
      throw new Error('API returned unsuccessful status');
    }

    const goldBarBuy = parseFloat(data.response.price.gold_bar.buy.replace(/,/g, ''));
    
    // Calculate other purities based on 96.5% Gold Bar Buy Price
    // Formula: (Price / 96.5) * Purity%
    const calculate = (purity: number) => {
      const price = (goldBarBuy / 96.5) * purity;
      return Math.floor(price).toLocaleString();
    };

    return {
      goldBar: data.response.price.gold_bar,
      goldOrnament: data.response.price.gold,
      gold18k: calculate(75),
      gold14k: calculate(58.5),
      gold9k: calculate(37.5),
      updateTime: `${data.response.update_date} ${data.response.update_time}`,
    };
  } catch (error) {
    console.error('Error fetching gold prices:', error);
    // Fallback data when API is down or unavailable
    return {
      goldBar: { buy: "42,300.00", sell: "42,400.00" },
      goldOrnament: { buy: "41,538.56", sell: "42,900.00" },
      gold18k: "32,875",
      gold14k: "25,643",
      gold9k: "16,437",
      updateTime: "ข้อมูลสำรอง (API ไม่พร้อมใช้งาน)",
    };
  }
};
