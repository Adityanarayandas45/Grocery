'use client'
import React from 'react'
import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'

export default function CartDrawer({
  open,
  onClose,
  cart,
  onAdd,          
  onRemove,
  onDelete,
  subtotal,
  discountPercent,
  discountAmount,
  couponAmount,
  total,
  onUndo,
  undoAvailable,
  onClear,
}: any) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2 }}>
   
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Your Cart</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

      
        <List>
          {cart.length === 0 && (
            <Typography sx={{ mt: 2 }}>Cart is empty</Typography>
          )}
          {cart.map((it: any) => (
            <React.Fragment key={it.id}>
              <ListItem
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  width="100%"
                >
                  <Typography variant="subtitle1">
                    {it.name} (₹{it.price})
                  </Typography>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(it.id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>

                
                <Stack direction="row" alignItems="center" spacing={1} mt={1}>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => onRemove(it.id)}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>

                  <Typography>{it.qty}</Typography>

                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => onAdd(it)}  
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Item Total: ₹{(it.price * it.qty).toFixed(2)}
                </Typography>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>

        
        <Box sx={{ mt: 2 }}>
          <Typography>Subtotal: ₹{subtotal.toFixed(2)}</Typography>
          <Typography>
            Auto Discount: {discountPercent}% (-₹{discountAmount.toFixed(2)})
          </Typography>
          <Typography>Coupon: -₹{couponAmount.toFixed(2)}</Typography>
          <Typography
            variant="h6"
            sx={{ mt: 1, fontWeight: 'bold', color: 'green' }}
          >
            Total: ₹{total.toFixed(2)}
          </Typography>
        </Box>

      
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button variant="contained" fullWidth>
            Checkout
          </Button>
          <Button variant="outlined" onClick={onClear}>
            Clear
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button disabled={!undoAvailable} onClick={onUndo}>
            Undo
          </Button>
        </Stack>
      </Box>
    </Drawer>
  )
}
