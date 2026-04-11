import { motion } from 'framer-motion'

const HREF =
  'https://wa.me/50664723165?text=' +
  encodeURIComponent('Hola, quiero hacer una reserva en La Catrina Azul')

export function WhatsAppFab() {
  return (
    <motion.a
      href={HREF}
      target="_blank"
      rel="noreferrer"
      aria-label="Reservar por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] md:bottom-8 md:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
        <path d="M19.11 17.27c-.3-.15-1.75-.86-2.02-.95-.27-.1-.47-.15-.67.15s-.77.95-.94 1.15c-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.14.3-.34.45-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37s-1.04 1.01-1.04 2.47c0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.08-.12-.27-.2-.57-.35zM16.02 4C9.39 4 4 9.39 4 16.02c0 2.11.55 4.17 1.6 5.99L4 28l6.13-1.61a11.94 11.94 0 0 0 5.89 1.51h.01c6.62 0 12.01-5.39 12.02-12.02C28.05 9.39 22.66 4 16.02 4zm0 22c-1.88 0-3.7-.5-5.29-1.46l-.38-.23-3.63.95.97-3.54-.25-.39A9.97 9.97 0 0 1 6 16.02C6 10.5 10.51 6 16.02 6 21.54 6 26 10.5 26 16.02 26 21.53 21.54 26 16.02 26z"/>
      </svg>
    </motion.a>
  )
}
