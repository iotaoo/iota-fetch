import { MD5 } from "crypto-es";

class RequestQueue {
  private static instance: RequestQueue;
  private queue: Map<string, AbortController>;

  constructor() {
    // 初始化 queue
    this.queue = new Map<string, AbortController>();

    // 如果已有实例，返回该实例（单例模式）
    if (RequestQueue.instance) {
      return RequestQueue.instance;
    }

    RequestQueue.instance = this;
  }

  // 私有方法，只能内部使用
  private sortObjectKeys(obj: any): any {
    if (typeof obj !== "object" || obj === null) return obj;
    if (Array.isArray(obj)) {
      return obj.map((item) => this.sortObjectKeys(item));
    }
    // 清洗：过滤 undefined / 函数 / 不参与接口的字段
    const cleaned: Record<string, any> = {};
    Object.keys(obj)
      .sort()
      .forEach((key) => {
        const value = obj[key];
        if (value === undefined || typeof value === "function") return;
        cleaned[key] = this.sortObjectKeys(value);
      });
    return cleaned;
  }

  // 获取队列
  public getQueue(): Map<string, AbortController> {
    return this.queue;
  }

  // 生成队列的key
  public createKey<T>(method: string, path: string, data?: T): string {
    const base = `${method}-${path}`;
    if (!data || Object.keys(data).length === 0) return base;

    const sortedData = this.sortObjectKeys(data);
    const str = JSON.stringify(sortedData);
    return `${base}-${MD5(str).toString()}`;
  }

  //设置queue
  public setQueue(key: string, controller: AbortController) {
    this.queue.set(key, controller);
  }

  //删除queue
  public deleteQueue(key: string) {
    this.queue.delete(key);
  }

  //判断包含key
  public hasQueue(key: string): boolean {
    return this.queue.has(key);
  }

  // 中断某个请求并删除队列中的 key
  public abortive(key: string): void {
    const controller = this.queue.get(key);
    controller?.abort();
    this.queue.delete(key); // 中断后移除该 key
  }

  // 中断所有请求并清空队列
  public removeResAll(): void {
    this.queue.forEach((controller) => controller.abort());
    this.queue.clear(); // 清除队列
  }
}

let requestQueue = new RequestQueue();

export { requestQueue };
