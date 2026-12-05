import { Notifier } from '../src/notifier';

describe('Notifier', () => {
  describe('fetch', () => {
    test('uses cross-fetch when global fetch is unavailable', () => {
      const originalFetch = global.fetch;
      delete global.fetch;

      try {
        new Notifier({
          projectId: 1,
          projectKey: 'key',
          remoteConfig: false,
        });
        expect(global.fetch).toEqual(expect.any(Function));
      } finally {
        global.fetch = originalFetch;
      }
    });

    test('does not replace an existing global fetch', () => {
      const originalFetch = global.fetch;
      const nativeFetch = jest.fn();
      global.fetch = nativeFetch;

      try {
        new Notifier({
          projectId: 1,
          projectKey: 'key',
          remoteConfig: false,
        });
        expect(global.fetch).toBe(nativeFetch);
      } finally {
        global.fetch = originalFetch;
      }
    });
  });

  describe('configuration', () => {
    describe('performanceStats', () => {
      test('is enabled by default', () => {
        const notifier = new Notifier({
          projectId: 1,
          projectKey: 'key',
          remoteConfig: false,
        });
        expect(notifier._opt.performanceStats).toEqual(true);
      });

      test('sets up instrumentation when enabled', () => {
        Notifier.prototype._instrument = jest.fn();
        const notifier = new Notifier({
          projectId: 1,
          projectKey: 'key',
          remoteConfig: false,
        });
        expect(notifier._instrument.mock.calls.length).toEqual(1);
      });

      test('can be disabled', () => {
        const notifier = new Notifier({
          projectId: 1,
          projectKey: 'key',
          performanceStats: false,
          remoteConfig: false,
        });
        expect(notifier._opt.performanceStats).toEqual(false);
      });

      test('does not set up instrumentation when disabled', () => {
        Notifier.prototype._instrument = jest.fn();
        const notifier = new Notifier({
          projectId: 1,
          projectKey: 'key',
          performanceStats: false,
          remoteConfig: false,
        });
        expect(notifier._instrument.mock.calls.length).toEqual(0);
      });
    });
  });
});
