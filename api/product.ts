export class RetryRequest {
  private url: string;
  private params: any;
  private retries: number;
  private retryDelay: number;

  constructor(
    url: string,
    params: any,
    maxRetries: number,
    retryDelay: number
  ) {
    this.url = url;
    this.params = params;
    this.retries = maxRetries;
    this.retryDelay = retryDelay;
  }

  send(
    successCallback: (response: any) => void,
    errorCallback: (error: any) => void,
    retryCallback: (retry: number) => void
  ) {
    fetch(this.url, this.params)
      .then(successCallback)
      .catch((err) => {
        if (this.retries <= 0) {
          errorCallback(err);
        } else {
          retryCallback(this.retries);
          this.retries -= 1;
          setTimeout(() => {
            this.send(successCallback, errorCallback, retryCallback);
          }, this.retryDelay);
        }
      });
  }
}

export function apiCreateProduct(title: string, price: number) {
  // Retry logik
  fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      price,
    }),
  })
    .then((res) => res.json())
    .then(console.log);
}

/*export async function apiDelayFunction(timeout: number): Promise<any> {
  let id = setTimeout(() => {
    throw new Error("Timeout error");
  }, timeout);

  const response = await fetch("http://localhost:3000/delayed");

  clearTimeout(id);

  return response;
}*/

export async function apiRequestWithTimeout(timeout: number): Promise<any> {
  const requestPromise = fetch("http://localhost:3000/delayed");
  const timeoutPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("timeout");
    }, timeout);
  });

  return Promise.race([requestPromise, timeoutPromise]);
}
