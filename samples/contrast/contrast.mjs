// 文字色と背景色の読みやすさを調べる（WCAGのコントラスト比）。
//   node contrast.mjs 767676 ffffff

function luminance(hex) {
  const rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = rgb.map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// 直接実行したときだけ結果を出す
if (import.meta.filename === process.argv[1]) {
  const [text, back] = process.argv.slice(2).map(c => c.replace('#', ''))
  if (![text, back].every(c => /^[0-9a-f]{6}$/i.test(c ?? ''))) {
    console.error('使い方: node contrast.mjs 767676 ffffff')
    process.exit(1)
  }

  const ratio = contrast(text, back)
  // 四捨五入すると、足りないのに4.5と出ることがあるので切り捨てる
  console.log(`${Math.floor(ratio * 100) / 100} : 1`)
  console.log(ratio >= 4.5 ? '本文に使えます' : ratio >= 3 ? '大きな文字なら使えます' : '読みにくい組み合わせです')
}
