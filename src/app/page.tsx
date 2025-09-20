
'use client'

import React, { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchItems } from '../lib/api'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Header from '../components/Header'
import FiltersPanel from '../components/FiltersPanel'
import ItemCard from '../components/ItemCard'
import CartDrawer from '../components/CartDrawer'
import { useCart } from '../hooks/useCart'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Snackbar from '@mui/material/Snackbar'
import MuiAlert, { AlertColor } from '@mui/material/Alert'
import { Item } from '../types'


const Alert = React.forwardRef<
  HTMLDivElement,
  { severity: AlertColor; onClose: () => void; children: React.ReactNode }
>(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />
})

export default function Page() {

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['items'],
    queryFn: fetchItems,
    staleTime: 1000 * 60 * 2,
  })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [sort, setSort] = useState<'price_asc' | 'price_desc' | null>(null)

  const {
    items: cart,
    addToCart,
    removeFromCart,
    deleteItemCompletely,
    subtotal,
    discountPercent,
    discountAmount,
    coupon,
    applyCoupon,
    removeCoupon,
    couponAmount,
    total,
    undoLast,
    undoStack,
    clearCart,
  } = useCart()

  const [cartOpen, setCartOpen] = useState(false)
  const [snack, setSnack] = useState<{ msg: string; severity: 'success' | 'error' } | null>(null)


  const categories = useMemo(() => {
    if (!data) return []
    return Array.from(new Set(data.map((d) => d.category)))
  }, [data])


  const filteredItems = useMemo(() => {
    if (!data) return []
    let list = [...data]

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          (i.description || '').toLowerCase().includes(q)
      )
    }

    if (category) list = list.filter((i) => i.category === category)

    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') list.sort((a, b) => b.price - a.price)

    return list
  }, [data, search, category, sort])

  function handleApplyCoupon(code: string) {
    const res = applyCoupon(code)
    if (res.ok) setSnack({ msg: res.message, severity: 'success' })
    else setSnack({ msg: res.message, severity: 'error' })
  }

  return (
    <>
      <Header
        onSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
      />

      <Container maxWidth="xl" sx={{ mt: 2 }}>
        <Grid container spacing={2}>

          <Grid >
            <FiltersPanel
              categories={categories}
              selectedCategory={category}
              onCategoryChange={(c) => setCategory(c)}
              sort={sort}
              onSort={(s) => setSort(s)}
              onApplyCoupon={handleApplyCoupon}
            />
          </Grid>


          <Grid >
            {isLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <CircularProgress />
              </Box>
            ) : isError ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Typography color="error" variant="h6">
                  Failed to load groceries. Please try again later.
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  {error instanceof Error ? error.message : 'Unknown error'}
                </Typography>
              </Box>
            ) : (
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2, px: 1 }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    All Groceries
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: 'text.secondary', px: 1}}>
                    Subtotal: ₹{subtotal.toFixed(2)}
                  </Typography>
                </Stack>



                {filteredItems.length === 0 ? (
                  <Typography color="text.secondary" sx={{ mt: 4 }}>
                    No items found. Try adjusting your search or filters.
                  </Typography>
                ) : (
                  <Grid container spacing={2}>
                    {filteredItems.map((it: Item) => (
                      <Grid key={it.id}>
                        <ItemCard item={it} onAdd={addToCart} />
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>


      <CartDrawer
  open={cartOpen}
  onClose={() => setCartOpen(false)}
  cart={cart}
  onAdd={addToCart}   
  onRemove={(id: string) => removeFromCart(id)}
  onDelete={(id: string) => deleteItemCompletely(id)}
  subtotal={subtotal}
  discountPercent={discountPercent}
  discountAmount={discountAmount}
  couponAmount={couponAmount}
  total={total}
  onUndo={undoLast}
  undoAvailable={undoStack.length > 0}
  onClear={clearCart}
/>


      {snack && (
        <Snackbar
          open
          autoHideDuration={3000}
          onClose={() => setSnack(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={() => setSnack(null)} severity={snack.severity}>
            {snack.msg}
          </Alert>
        </Snackbar>
      )}
    </>
  )
}
