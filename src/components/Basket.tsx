import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useBasket, money } from '../lib/basket'
import { products } from '../data/nati'
import ProductArt from './ProductArt'
import Qty from './Qty'
import JuiceGlass from './JuiceGlass'

export function BasketLines({ editable = true }: { editable?: boolean }) {
  const { lines, setQty } = useBasket()
  return (
    <ul className="lines">
      {lines.map((l) => {
        const p = products.find((x) => x.id === l.productId)
        return (
          <li key={l.key} className="line">
            <div className="line-art">
              {l.productId === 'pressed-juice' || l.productId === 'custom-juice' ? (
                <JuiceGlass ids={l.detail?.split(',').map((n) => n.trim()) ?? []} small />
              ) : (
                p && <ProductArt art={p.art} />
              )}
            </div>
            <div className="line-text">
              <p className="line-name">{l.name}</p>
              {l.detail && <p className="line-detail">{l.detail}</p>}
              <p className="line-price">{money(l.unit * l.qty)}</p>
            </div>
            {editable ? (
              <Qty value={l.qty} onChange={(q) => setQty(l.key, q)} label={l.name} allowZero />
            ) : (
              <span className="line-qty">× {l.qty}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Basket() {
  const { open, setOpen, lines, total, count } = useBasket()
  const navigate = useNavigate()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('no-scroll')
    panel.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('no-scroll')
    }
  }, [open, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="scrim"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panel}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your basket"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
          >
            <div className="drawer-head">
              <h2>Your basket</h2>
              <button className="text-button" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            {lines.length === 0 ? (
              <div className="drawer-empty">
                <p>Nothing in here yet.</p>
                <button
                  className="button"
                  onClick={() => {
                    setOpen(false)
                    navigate('/shop')
                  }}
                >
                  Go to the shop
                </button>
              </div>
            ) : (
              <>
                <div className="drawer-body">
                  <BasketLines />
                </div>
                <div className="drawer-foot">
                  <p className="drawer-total">
                    <span>
                      {count} item{count === 1 ? '' : 's'}
                    </span>
                    <strong>{money(total)}</strong>
                  </p>
                  <p className="small">Collect from the counter at 2 Fulham High Street. Pay when you pick up.</p>
                  <button
                    className="button button-full"
                    onClick={() => {
                      setOpen(false)
                      navigate('/checkout')
                    }}
                  >
                    Choose a collection time
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
