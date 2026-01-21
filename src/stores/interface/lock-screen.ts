export interface LockScreenState {
  isLock: Ref<boolean>
  loginPassword: Ref<string>
  lockPassword: Ref<string>
  toggleLock: (locked: boolean) => void
  setLockPassword: (password: string) => void
  saveLockPassword: (password: string) => void
  resetLockPassword: () => void
  verifyLockPassword: (password: string) => boolean
}
