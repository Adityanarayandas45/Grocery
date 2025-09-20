
'use client'
import React from 'react'
import { Item } from '../types'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

export default function ItemCard({ item, onAdd }: { item: Item, onAdd: (i: Item) => void }) {
  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6">{item.name}</Typography>
        <Typography variant="body2" color="text.secondary">{item.category}</Typography>
        <Box sx={{ mt: 1 }}>
          <Typography variant="subtitle1">₹{item.price.toFixed(2)}</Typography>
        </Box>
        <Typography sx={{ mt: 1 }} variant="body2">{item.description}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onAdd(item)}>Add</Button>
      </CardActions>
    </Card>
  )
}
