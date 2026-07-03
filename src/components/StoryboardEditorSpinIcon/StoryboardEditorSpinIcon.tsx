import { Image, View } from '@tarojs/components'

import './StoryboardEditorSpinIcon.css'

type StoryboardEditorSpinIconProps = {
  src: string
  size: number
  spinning?: boolean
}

export function StoryboardEditorSpinIcon({
  src,
  size,
  spinning = false,
}: StoryboardEditorSpinIconProps) {
  return (
    <View
      className={`storyboard-editor-spin-icon box-border flex shrink-0 items-center justify-center ${spinning ? 'storyboard-editor-spin' : ''}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <Image className='block h-full w-full' src={src} mode='aspectFit' />
    </View>
  )
}
