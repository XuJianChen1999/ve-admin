export const UserType = {
  Staff: 1,
  Visitor: 2,
  Service: 3,
  Consumer: 4,
  Supplier: 5,
  BlackList: 6,
}

export const UserTypeText = {
  [UserType.Staff]: '员工',
  [UserType.Visitor]: '游客',
  [UserType.Service]: '服务商',
  [UserType.Consumer]: '用户/顾客',
  [UserType.Supplier]: '供应商',
  [UserType.BlackList]: '黑名单',
}
