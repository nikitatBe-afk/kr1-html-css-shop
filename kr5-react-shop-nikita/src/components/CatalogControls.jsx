import { Button, Checkbox, FormControlLabel, InputAdornment, MenuItem, TextField } from '@mui/material'
import SearchRounded from '@mui/icons-material/SearchRounded'
import { categories } from '../catalog'

export default function CatalogControls({ filters, change, reset, count }) {
  const field = name => ({
    name, value: filters[name] || '',
    onChange: event => change(name, event.target.value),
  })
  return (
    <section className="controls" aria-label="Поиск и фильтры">
      <div className="filters">
        <TextField type="search" placeholder="Поиск по названию" {...field('q')}
          slotProps={{ htmlInput: { 'aria-label': 'Поиск по названию' },
            input: { startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment> } }} />
        <TextField label="Категория" select {...field('category')} value={filters.category || 'all'}>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
        </TextField>
        <div className="range">
          <TextField type="number" label="От, ₽" {...field('min')} slotProps={{ htmlInput: { min: 0 } }} />
          <TextField type="number" label="До, ₽" {...field('max')} slotProps={{ htmlInput: { min: 0 } }} />
        </div>
        <TextField label="Сортировка" select {...field('sort')} value={filters.sort || 'all'}>
          <MenuItem value="all">По умолчанию</MenuItem>
          <MenuItem value="asc">Сначала дешёвые</MenuItem>
          <MenuItem value="desc">Сначала дорогие</MenuItem>
          <MenuItem value="name">По названию</MenuItem>
        </TextField>
      </div>
      <div className="filter-line">
        <FormControlLabel label="Только в наличии" control={
          <Checkbox checked={Boolean(filters.stock)} onChange={e => change('stock', e.target.checked ? '1' : '')} />
        } />
        <Button disabled={!Object.keys(filters).length} onClick={reset}>Сбросить</Button>
        <span aria-live="polite">Найдено товаров — {count}</span>
      </div>
    </section>
  )
}
