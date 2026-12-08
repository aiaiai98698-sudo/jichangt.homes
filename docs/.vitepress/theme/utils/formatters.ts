export function formatPriceCny(val: number | null | undefined): string {
  if (val === null || val === undefined || Number.isNaN(val)) return '待核实';
  return Number.isInteger(val) ? `¥${val}` : `¥${val.toFixed(2).replace(/0$/, '')}`;
}

export function formatTrafficGb(gb: number | null | undefined): string {
  if (gb === null || gb === undefined || Number.isNaN(gb)) return '待核实';
  if (gb >= 1024 && gb % 1024 === 0) return `${gb / 1024}TB`;
  if (gb >= 1024) return `${(gb / 1024).toFixed(1)}TB`;
  return `${gb}GB`;
}

export function formatResetLabel(resetType: string): string {
  switch (resetType) {
    case 'monthly_reset':
      return '每月重置';
    case 'total_one_time':
      return '一次性总流量';
    case 'annual_total':
      return '全年总流量（非每月重置）';
    default:
      return '周期未注明（待核实）';
  }
}

export function formatDataStatusLabel(status: string): string {
  const map: Record<string, string> = {
    measured: '实测截图档案',
    user_supplied: '用户提供历史资料',
    vendor_reported: '品牌公开资料',
    third_party: '第三方核实',
    historical: '历史归档记录',
    verified: '已核实',
    pending: '待核实',
    not_tested: '未实测',
    unknown: '未知 / 待核实',
    entry_reference_only: '仅入门参考（缺完整表）',
    active_record: '资料在档',
    limited: '限时 / 限量档'
  };
  return map[status] || status;
}
