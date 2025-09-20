'use client'

import React from 'react'
import { Box, Container, Typography, Stack, Link, IconButton, Divider } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        pt: 4,
        pb: 2,
        backgroundColor: '#2e7d32',
        color: 'white',
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={3}
        >
   
          <Stack direction="row" alignItems="center" spacing={1}>
            <ShoppingBasketIcon fontSize="large" sx={{ color: 'white' }} />
            <Typography variant="h6" fontWeight={700} sx={{ color: '#fff' }}>
              Grocery <span style={{ color: '#ffeb3b' }}>Shop</span>
            </Typography>
          </Stack>
          <Typography variant="body2" sx={{ opacity: 0.9, color: 'white' }}>
            Fresh groceries delivered at your doorstep.
          </Typography>

        
          <Stack direction="row" spacing={3}>
            <Link href="#" underline="hover" sx={{ fontSize: 14, color: 'white' }}>
              Privacy Policy
            </Link>
            <Link href="#" underline="hover" sx={{ fontSize: 14, color: 'white' }}>
              Terms of Service
            </Link>
            <Link href="#" underline="hover" sx={{ fontSize: 14, color: 'white' }}>
              Contact Us
            </Link>
          </Stack>


          <Stack direction="row" spacing={1}>
            <IconButton color="inherit" size="small" href="#" sx={{ color: 'white' }}>
              <FacebookIcon />
            </IconButton>
            <IconButton color="inherit" size="small" href="#" sx={{ color: 'white' }}>
              <TwitterIcon />
            </IconButton>
            <IconButton color="inherit" size="small" href="#" sx={{ color: 'white' }}>
              <InstagramIcon />
            </IconButton>
          </Stack>
        </Stack>


        <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.3)' }} />

       
        <Typography variant="body2" align="center" sx={{ opacity: 0.8, color: 'white' }}>
           {new Date().getFullYear()} Grocery Shop. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}
