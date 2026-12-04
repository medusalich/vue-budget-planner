const signedInMemberId = ref('user-1');

/** Every caller shares the same id, fixed to `'user-1'` because the demo has no sign-in. */
export function useSignedInMember() {
  return { signedInMemberId };
}
