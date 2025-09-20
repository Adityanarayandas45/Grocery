
'use client'
import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import Badge from '@mui/material/Badge'
import InputBase from '@mui/material/InputBase'
import Box from '@mui/material/Box'
import { alpha, styled } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'
import Button from '@mui/material/Button'

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.06),
  '&:hover': { backgroundColor: alpha(theme.palette.common.white, 0.12) },
  marginLeft: 0,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '4px 8px'
}))

export default function Header({
  onSearch,
  onOpenCart,
  cartCount
}: {
  onSearch: (q: string) => void
  onOpenCart: () => void
  cartCount: number
}) {
  return (
    <AppBar position="sticky" color="primary" enableColorOnDark>
      <Toolbar>
        <Typography variant="h6" sx={{ mr: 3 }}>
          Grocery Shop
        </Typography>

        <Box sx={{ flex: 1 }}>
          <Search>
            <SearchIcon />
            <InputBase
              placeholder="Search groceries…"
              sx={{ ml: 1, flex: 1 }}
              onChange={(e) => onSearch(e.target.value)}
            />
          </Search>
        </Box>

        <Button variant="outlined" color="inherit" sx={{ ml: 2, mr: 1 }}>
          Categories
        </Button>

        <IconButton color="inherit" onClick={onOpenCart}>
          <Badge badgeContent={cartCount} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
