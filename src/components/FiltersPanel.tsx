
'use client'
import React from 'react'
import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'

type Props = {
  categories: string[]
  selectedCategory: string | null
  onCategoryChange: (c: string | null) => void
  sort: 'price_asc' | 'price_desc' | null
  onSort: (s: 'price_asc' | 'price_desc' | null) => void
  onApplyCoupon: (code: string) => void
}

export default function FiltersPanel({ categories, selectedCategory, onCategoryChange, sort, onSort, onApplyCoupon }: Props) {
  const [coupon, setCoupon] = React.useState('')

  return (
    <Box sx={{ p: 2, borderRight: '1px solid rgba(0,0,0,0.06)', minWidth: 220 }}>
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={selectedCategory ?? 'ALL'}
          label="Category"
          onChange={(e: SelectChangeEvent) => onCategoryChange(e.target.value === 'ALL' ? null : e.target.value)}
        >
          <MenuItem value="ALL">All</MenuItem>
          {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </Select>
      </FormControl>

      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Sort</InputLabel>
        <Select
          value={sort ?? 'none'}
          label="Sort"
          onChange={(e) => onSort(e.target.value === 'price_asc' ? 'price_asc' : e.target.value === 'price_desc' ? 'price_desc' : null)}
        >
          <MenuItem value="none">None</MenuItem>
          <MenuItem value="price_asc">Price: Low to High</MenuItem>
          <MenuItem value="price_desc">Price: High to Low</MenuItem>
        </Select>
      </FormControl>

      <Stack direction="row" spacing={1}>
        <TextField
          label="Coupon"
          size="small"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <Button variant="contained" onClick={() => { onApplyCoupon(coupon); setCoupon('') }}>Apply</Button>
      </Stack>
    </Box>
  )
}
