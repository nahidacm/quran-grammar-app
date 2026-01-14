
import { Card, Tag, Tree } from 'antd'
import type { Ayah } from '../types/quran'

export default function AyahView({ ayah, onTermClick }: { ayah: Ayah; onTermClick: (id: string) => void }) {
  return (
    <Card style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 28, textAlign: 'right' }}>{ayah.text}</h2>

      <h3>শব্দ বিশ্লেষণ</h3>
      {ayah.words.map((w, i) => (
        <Card key={i} size="small" style={{ marginBottom: 8 }}>
          <b style={{ fontSize: 22 }}>{w.arabic}</b>
          <p>অর্থ: {w.meaningBn}</p>
          <Tag onClick={() => onTermClick(w.i3rab.id)}>{w.i3rab.label}</Tag>
          <Tag onClick={() => onTermClick(w.nahwPosition.id)}>{w.nahwPosition.label}</Tag>
        </Card>
      ))}

      <h3>বাক্য-স্তরের ই‘রাব ট্রি</h3>
      <Tree treeData={ayah.tree} />
    </Card>
  )
}
