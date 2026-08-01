import { motion } from 'framer-motion'
import { WhatsAppIcon } from './icons'
import { COMPANY } from '@/utils/constants'

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi Leba Lee Moses Services, I'd like to enquire about a water/plumbing service."
  )

  return (
    <motion.a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-conserve text-white shadow-xl shadow-conserve/40"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-conserve/50 animate-ripple" />
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  )
}
