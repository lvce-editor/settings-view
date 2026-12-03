export interface SettingItemOption {
  readonly id: string
  readonly label: string
}

export interface SettingItem {
  readonly aliases?: readonly string[]
  readonly category: string
  readonly description: string
  readonly heading: string
  readonly id: string
  readonly options?: readonly SettingItemOption[]
  readonly type: number
  readonly validate?: (value: unknown) => string
  readonly validationId?: number
  readonly value: unknown
}
