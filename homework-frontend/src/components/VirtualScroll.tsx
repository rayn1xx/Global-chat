import { Virtuoso } from 'react-virtuoso'
import type { ReactNode, Key } from 'react'

type Props<T> = {
  items: T[]
  itemContent: (index: number, item: T) => ReactNode
  computeKey?: (index: number, item: T) => Key
  footer?: ReactNode
}

function VirtualScrollInner<T>({ items, itemContent, computeKey, footer }: Props<T>) {
  return (
    <Virtuoso
      style={{ height: '100%' }}
      totalCount={items.length}
      itemContent={(index) => itemContent(index, items[index])}
      computeItemKey={computeKey ? (index) => computeKey(index, items[index]) : undefined}
      followOutput="smooth"
      components={{ Footer: () => (footer ? <>{footer}</> : null) }}
    />
  )
}

export default VirtualScrollInner as <T>(props: Props<T>) => JSX.Element
