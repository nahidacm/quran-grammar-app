
import { Drawer } from 'antd'
import { grammarTerms } from '../data/grammarTerms'

export default function GrammarDrawer({ termId, onClose }: { termId: string | null; onClose: () => void }) {
  const term = termId ? grammarTerms[termId] : null
  return (
    <Drawer open={!!termId} onClose={onClose} title={term?.title} width={420}>
      <p>{term?.description}</p>
    </Drawer>
  )
}
