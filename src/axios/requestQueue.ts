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

  // Canonicalize request data so equivalent objects share a queue key.
  private sortObjectKeys(value: unknown, seen = new WeakSet<object>()): unknown {
    if (value === null || typeof value !== "object") {
      if (typeof value === "function" || typeof value === "undefined" || typeof value === "symbol") {
        return undefined;
      }
      return typeof value === "bigint" ? `${value}n` : value;
    }
    if (seen.has(value)) return "[Circular]";
    if (value instanceof Date) return value.toISOString();

    seen.add(value);
    if (Array.isArray(value)) {
      return value.map((item) => {
        const normalized = this.sortObjectKeys(item, seen);
        return normalized === undefined ? null : normalized;
      });
    }

    const cleaned: Record<string, unknown> = {};
    Object.keys(value).sort().forEach((key) => {
      const normalized = this.sortObjectKeys((value as Record<string, unknown>)[key], seen);
      if (normalized !== undefined) cleaned[key] = normalized;
    });
    return cleaned;
  }

  // 获取队列
  public getQueue(): ReadonlyMap<string, AbortController> {
    return new Map(this.queue);
  }

  // 生成队列的key
  public createKey<T>(method: string, path: string, data?: T): string {
    const base = `${method}-${path}`;
    const sortedData = this.sortObjectKeys(data);
    if (sortedData === undefined) return base;
    const str = JSON.stringify(sortedData);
    return str === undefined ? base : `${base}-${MD5(str).toString()}`;
  }

  //设置queue
  public setQueue(key: string, controller: AbortController) {
    this.queue.set(key, controller);
  }

  //删除queue
  public deleteQueue(key: string, controller?: AbortController) {
    if (!controller || this.queue.get(key) === controller) this.queue.delete(key);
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
