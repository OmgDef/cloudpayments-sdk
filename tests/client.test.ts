import { describe, it, expect } from 'vitest';
import { CloudPaymentsClient } from '../src/client';

describe('CloudPaymentsClient', () => {
  it('should throw when publicId is empty', () => {
    expect(() => new CloudPaymentsClient({ publicId: '', apiKey: 'sk' })).toThrow(
      'publicId is required',
    );
  });

  it('should throw when apiKey is empty', () => {
    expect(() => new CloudPaymentsClient({ publicId: 'pk', apiKey: '' })).toThrow(
      'apiKey is required',
    );
  });

  it('should use default baseUrl', () => {
    const client = new CloudPaymentsClient({
      publicId: 'pk',
      apiKey: 'sk',
    });
    expect(client.baseUrl).toBe('https://api.cloudpayments.ru');
  });

  it('should use custom baseUrl', () => {
    const client = new CloudPaymentsClient({
      publicId: 'pk',
      apiKey: 'sk',
      baseUrl: 'https://x.example.com',
    });
    expect(client.baseUrl).toBe('https://x.example.com');
  });

  it('should use default timeout 30000', () => {
    const client = new CloudPaymentsClient({
      publicId: 'pk',
      apiKey: 'sk',
    });
    expect(client.timeout).toBe(30000);
  });

  it('should accept custom timeout', () => {
    const client = new CloudPaymentsClient({
      publicId: 'pk',
      apiKey: 'sk',
      timeout: 60000,
    });
    expect(client.timeout).toBe(60000);
  });

  it('should generate Basic auth header correctly', () => {
    const client = new CloudPaymentsClient({
      publicId: 'pk_a',
      apiKey: 'sk_b',
    });
    const expected = Buffer.from('pk_a:sk_b').toString('base64');
    expect(client.getAuthorizationHeader()).toBe('Basic ' + expected);
  });
});
