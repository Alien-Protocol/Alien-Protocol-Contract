// Reject unsupported HOT wallet SDK calls.
export const HOT = {
  request(): Promise<never> {
    return Promise.reject(new Error("HOT Wallet is not supported in this build."));
  },
};
