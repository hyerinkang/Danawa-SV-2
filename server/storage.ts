import type { Nation, RadarModel, RadarResponse } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getRadarData(month: string, nation: Nation): Promise<RadarResponse | null>;
  saveRadarData(month: string, nation: Nation, models: RadarModel[]): Promise<void>;
  getLatestMonth(): Promise<string>;
}

export class MemStorage implements IStorage {
  private radarData: Map<string, RadarResponse>;

  constructor() {
    this.radarData = new Map();
    this.initializeSampleData();
  }

  private getKey(month: string, nation: Nation): string {
    return `${month}:${nation}`;
  }

  private initializeSampleData(): void {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const year = lastMonth.getFullYear();
    const month = String(lastMonth.getMonth() + 1).padStart(2, "0");
    const monthStr = `${year}-${month}-00`;

    const domesticModels: RadarModel[] = [
      { id: randomUUID(), modelName: "캐스퍼", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 8234, prevSales: 5120, momAbs: 3114, momPct: 0.608, rank: 3, prevRank: 8, rankChange: 5, score: 2.45, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "아반떼", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 12450, prevSales: 9876, momAbs: 2574, momPct: 0.261, rank: 1, prevRank: 2, rankChange: 1, score: 2.12, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "그랜저", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 10234, prevSales: 7890, momAbs: 2344, momPct: 0.297, rank: 2, prevRank: 4, rankChange: 2, score: 1.98, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "K5", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 7654, prevSales: 5678, momAbs: 1976, momPct: 0.348, rank: 5, prevRank: 9, rankChange: 4, score: 1.87, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "소나타", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 8976, prevSales: 7234, momAbs: 1742, momPct: 0.241, rank: 4, prevRank: 5, rankChange: 1, score: 1.65, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "쏘렌토", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 6543, prevSales: 4890, momAbs: 1653, momPct: 0.338, rank: 6, prevRank: 11, rankChange: 5, score: 1.54, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "산타페", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 5876, prevSales: 4321, momAbs: 1555, momPct: 0.360, rank: 7, prevRank: 12, rankChange: 5, score: 1.48, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "스포티지", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 5432, prevSales: 4123, momAbs: 1309, momPct: 0.318, rank: 8, prevRank: 10, rankChange: 2, score: 1.35, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "투싼", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 4987, prevSales: 3890, momAbs: 1097, momPct: 0.282, rank: 9, prevRank: 13, rankChange: 4, score: 1.22, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "셀토스", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 4567, prevSales: 3567, momAbs: 1000, momPct: 0.280, rank: 10, prevRank: 14, rankChange: 4, score: 1.15, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "G80", manufacturer: "제네시스", nation: "domestic", month: monthStr, sales: 3456, prevSales: 2567, momAbs: 889, momPct: 0.346, rank: 11, prevRank: 18, rankChange: 7, score: 1.08, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "팰리세이드", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 3234, prevSales: 2456, momAbs: 778, momPct: 0.317, rank: 12, prevRank: 17, rankChange: 5, score: 0.98, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "GV80", manufacturer: "제네시스", nation: "domestic", month: monthStr, sales: 2987, prevSales: 2234, momAbs: 753, momPct: 0.337, rank: 13, prevRank: 19, rankChange: 6, score: 0.92, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "K8", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 2765, prevSales: 2123, momAbs: 642, momPct: 0.302, rank: 14, prevRank: 16, rankChange: 2, score: 0.85, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "아이오닉5", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 2543, prevSales: 1987, momAbs: 556, momPct: 0.280, rank: 15, prevRank: 20, rankChange: 5, score: 0.78, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "EV6", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 2345, prevSales: 1876, momAbs: 469, momPct: 0.250, rank: 16, prevRank: 21, rankChange: 5, score: 0.72, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "카니발", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 2123, prevSales: 1678, momAbs: 445, momPct: 0.265, rank: 17, prevRank: 22, rankChange: 5, score: 0.68, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "G70", manufacturer: "제네시스", nation: "domestic", month: monthStr, sales: 1987, prevSales: 1567, momAbs: 420, momPct: 0.268, rank: 18, prevRank: 23, rankChange: 5, score: 0.62, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "스타리아", manufacturer: "현대", nation: "domestic", month: monthStr, sales: 1765, prevSales: 1389, momAbs: 376, momPct: 0.271, rank: 19, prevRank: 24, rankChange: 5, score: 0.55, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "모하비", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 1543, prevSales: 1234, momAbs: 309, momPct: 0.250, rank: 20, prevRank: 25, rankChange: 5, score: 0.48, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "레이", manufacturer: "기아", nation: "domestic", month: monthStr, sales: 1234, prevSales: 0, momAbs: 1234, momPct: 5.0, rank: 21, prevRank: null, rankChange: null, score: 0.42, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=domestic&Tab=Model&Work=record` },
    ];

    const exportModels: RadarModel[] = [
      { id: randomUUID(), modelName: "E-Class", manufacturer: "Mercedes-Benz", nation: "export", month: monthStr, sales: 2876, prevSales: 1987, momAbs: 889, momPct: 0.447, rank: 1, prevRank: 3, rankChange: 2, score: 2.15, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "5 Series", manufacturer: "BMW", nation: "export", month: monthStr, sales: 2654, prevSales: 1876, momAbs: 778, momPct: 0.415, rank: 2, prevRank: 4, rankChange: 2, score: 1.98, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "A6", manufacturer: "Audi", nation: "export", month: monthStr, sales: 1987, prevSales: 1345, momAbs: 642, momPct: 0.477, rank: 3, prevRank: 7, rankChange: 4, score: 1.85, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "X5", manufacturer: "BMW", nation: "export", month: monthStr, sales: 1765, prevSales: 1234, momAbs: 531, momPct: 0.430, rank: 4, prevRank: 8, rankChange: 4, score: 1.72, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "GLE", manufacturer: "Mercedes-Benz", nation: "export", month: monthStr, sales: 1654, prevSales: 1156, momAbs: 498, momPct: 0.431, rank: 5, prevRank: 9, rankChange: 4, score: 1.58, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Q5", manufacturer: "Audi", nation: "export", month: monthStr, sales: 1543, prevSales: 1098, momAbs: 445, momPct: 0.405, rank: 6, prevRank: 10, rankChange: 4, score: 1.45, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Model Y", manufacturer: "Tesla", nation: "export", month: monthStr, sales: 1432, prevSales: 987, momAbs: 445, momPct: 0.451, rank: 7, prevRank: 12, rankChange: 5, score: 1.38, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "C-Class", manufacturer: "Mercedes-Benz", nation: "export", month: monthStr, sales: 1345, prevSales: 934, momAbs: 411, momPct: 0.440, rank: 8, prevRank: 13, rankChange: 5, score: 1.28, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "3 Series", manufacturer: "BMW", nation: "export", month: monthStr, sales: 1234, prevSales: 876, momAbs: 358, momPct: 0.409, rank: 9, prevRank: 14, rankChange: 5, score: 1.15, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Cayenne", manufacturer: "Porsche", nation: "export", month: monthStr, sales: 1123, prevSales: 789, momAbs: 334, momPct: 0.423, rank: 10, prevRank: 15, rankChange: 5, score: 1.05, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "RAV4", manufacturer: "Toyota", nation: "export", month: monthStr, sales: 987, prevSales: 678, momAbs: 309, momPct: 0.456, rank: 11, prevRank: 18, rankChange: 7, score: 0.95, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "X3", manufacturer: "BMW", nation: "export", month: monthStr, sales: 876, prevSales: 598, momAbs: 278, momPct: 0.465, rank: 12, prevRank: 19, rankChange: 7, score: 0.88, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "A4", manufacturer: "Audi", nation: "export", month: monthStr, sales: 765, prevSales: 534, momAbs: 231, momPct: 0.433, rank: 13, prevRank: 20, rankChange: 7, score: 0.78, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Camry", manufacturer: "Toyota", nation: "export", month: monthStr, sales: 654, prevSales: 456, momAbs: 198, momPct: 0.434, rank: 14, prevRank: 21, rankChange: 7, score: 0.68, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Panamera", manufacturer: "Porsche", nation: "export", month: monthStr, sales: 543, prevSales: 378, momAbs: 165, momPct: 0.437, rank: 15, prevRank: 22, rankChange: 7, score: 0.58, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
      { id: randomUUID(), modelName: "Model 3", manufacturer: "Tesla", nation: "export", month: monthStr, sales: 432, prevSales: 0, momAbs: 432, momPct: 5.0, rank: 16, prevRank: null, rankChange: null, score: 0.48, danawaUrl: `https://auto.danawa.com/auto/?Month=${monthStr}&Nation=export&Tab=Model&Work=record` },
    ];

    this.radarData.set(this.getKey(monthStr, "domestic"), {
      models: domesticModels,
      month: monthStr,
      nation: "domestic",
      lastUpdated: new Date().toISOString(),
    });

    this.radarData.set(this.getKey(monthStr, "export"), {
      models: exportModels,
      month: monthStr,
      nation: "export",
      lastUpdated: new Date().toISOString(),
    });
  }

  async getRadarData(month: string, nation: Nation): Promise<RadarResponse | null> {
    const key = this.getKey(month, nation);
    const data = this.radarData.get(key);
    
    if (data) {
      return data;
    }

    return {
      models: [],
      month,
      nation,
      lastUpdated: new Date().toISOString(),
    };
  }

  async saveRadarData(month: string, nation: Nation, models: RadarModel[]): Promise<void> {
    const key = this.getKey(month, nation);
    this.radarData.set(key, {
      models,
      month,
      nation,
      lastUpdated: new Date().toISOString(),
    });
  }

  async getLatestMonth(): Promise<string> {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const year = lastMonth.getFullYear();
    const month = String(lastMonth.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}-00`;
  }
}

export const storage = new MemStorage();
