'use client'
import { useLenis } from '@/hooks/useLenis'
import Cursor from '@/components/ui/Cursor'
import Loader from '@/components/ui/Loader'

export default function ClientInit() {
  useLenis()

  return (
    <>
      <Loader />
      <Cursor />
    </>
  )
}
