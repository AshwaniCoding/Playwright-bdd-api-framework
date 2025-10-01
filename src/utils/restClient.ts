import { APIRequestContext, APIResponse } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class RestClient {
  private requestContext: APIRequestContext;
  private endpoint: string = '';
  private headers: Record<string, string> = {};
  private queryParams: URLSearchParams = new URLSearchParams();
  private pathParams: string[] = [];
  private body: any = null;
  private response: APIResponse | null = null;

  constructor(requestContext: APIRequestContext) {
    this.requestContext = requestContext;
  }

  setEndpoint(endpoint: string) {
    this.endpoint = endpoint;
  }

  setHeader(key: string, value: string) {
    this.headers[key] = value;
  }

  setBearerToken(token: string) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  setQueryParam(key: string, value: string) {
    this.queryParams.append(key, value);
  }

  setPathParam(param: string) {
    this.pathParams.push(param);
  }

  setBodyFromFile(fileName: string) {
    const filePath = path.join(__dirname, '../../data', fileName);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    this.body = JSON.parse(fileContent);
  }

  setBodyFromObject(pojo: object) {
    this.body = pojo;
  }

  private buildUrl(): string {
    let url = this.endpoint;

    // Append path params
    if (this.pathParams.length > 0) {
      url = [url, ...this.pathParams].join('/');
    }

    // Append query params
    const queryString = this.queryParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    return url;
  }

  async get() {
    const url = this.buildUrl();
    this.response = await this.requestContext.get(url, {
      headers: this.headers,
    });
    return this.response;
  }

  async post() {
    const url = this.buildUrl();
    this.response = await this.requestContext.post(url, {
      headers: this.headers,
      data: this.body,
    });
    return this.response;
  }

  async put() {
    const url = this.buildUrl();
    this.response = await this.requestContext.put(url, {
      headers: this.headers,
      data: this.body,
    });
    return this.response;
  }

  getStatusCode(): number {
    return this.response?.status() ?? 0;
  }

  async getResponseFieldValue(jsonPath: string): Promise<any> {
    const json = await this.response?.json();
    return jsonPath.split('.').reduce((obj, key) => obj?.[key], json);
  }

  async isFieldAvailable(jsonPath: string): Promise<boolean> {
    const value = await this.getResponseFieldValue(jsonPath);
    return value !== undefined && value !== null && value !== '';
  }

  getResponse(): APIResponse | null {
    return this.response;
  }
}