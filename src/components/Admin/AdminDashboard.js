import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  MenuItem,
  Input
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  Category as CategoryIcon,
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
  ExpandMore as ExpandMoreIcon,
  Save as SaveIcon,
  CloudUpload as CloudUploadIcon
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import api from '../../services/api';

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function ModernAdminDashboard() {
  const [tabValue, setTabValue] = useState(0);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [notification, setNotification] = useState('');
  const [posEdits, setPosEdits] = useState({});

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: '', // will store category id
    price: '',
    stock: '',
    imageUrl: '',
    videoUrl: '',
    highResImageUrl: '',
    homePosition: ''
  });

  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      // Load categories first
      const categoriesRes = await api.get('/api/categories');
      const categories = (categoriesRes.data || []).filter(c => c && c.id);
      setCategories(categories);

      // Then load products and users
      const [productsRes, usersRes] = await Promise.all([
        api.get('/api/products'),
        api.get('/api/users')
      ]);

      // Filter products and ensure they have valid categories
      const products = (productsRes.data.content || productsRes.data).filter(p => p && p.id && (p.category === null || p.category === undefined || categories.some(c => c.id === p.category?.id)));
      setProducts(products);

      setUsers((usersRes.data.content || usersRes.data).filter(u => u && u.id));
    } catch (error) {
      console.error('Error fetching data:', error);
      setNotification('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleOpenDialog = (type, item = null) => {
    setDialogType(type);
    setEditingItem(item);
    setOpenDialog(true);

    if (item) {
      if (type === 'product') {
        setProductForm({
          name: item.name,
          description: item.description,
          category: item.category?.id || '',
          price: item.price,
          stock: item.stock,
          imageUrl: item.imageUrl || '',
          videoUrl: item.videoUrl || '',
          highResImageUrl: item.highResImageUrl || '',
          homePosition: item.homePosition ?? 0
        });
      } else if (type === 'category') {
        setCategoryForm({
          name: item.name,
          description: item.description
        });
      }
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingItem(null);
    setProductForm({ name: '', description: '', category: '', price: '', stock: '', imageUrl: '', videoUrl: '', highResImageUrl: '', homePosition: '' });
    setCategoryForm({ name: '', description: '' });
  };

  const handleFileUpload = async (file, field) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/api/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setProductForm(prev => ({ ...prev, [field]: response.data.url }));
      setNotification('File uploaded successfully!');
    } catch (error) {
      setNotification('Error uploading file');
    }
  };

  const handleProductSubmit = async () => {
    try {
      const payload = {
        ...productForm,
        category: productForm.category ? { id: Number(productForm.category) } : null
      };
      if (editingItem) {
        await api.put(`/api/products/${editingItem.id}`, payload);
        setNotification('Product updated successfully!');
      } else {
        await api.post('/api/products', payload);
        setNotification('Product created successfully!');
      }
      fetchAllData();
      handleCloseDialog();
    } catch (error) {
      setNotification('Error saving product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/api/products/${id}`);
        setNotification('Product deleted successfully!');
        fetchAllData();
      } catch (error) {
        setNotification('Error deleting product');
      }
    }
  };

  const handleCategorySubmit = async () => {
    try {
      if (editingItem) {
        await api.put(`/api/categories/${editingItem.id}`, categoryForm);
        setNotification('Category updated successfully!');
      } else {
        await api.post('/api/categories', categoryForm);
        setNotification('Category created successfully!');
      }
      fetchAllData();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving category:', error);
      setNotification('Error saving category');
    }
  };

  const getProductStats = () => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + ((p.price || 0) * (p.stock || 0)), 0);
    const lowStock = products.filter(p => (p.stock || 0) < 10).length;
    const totalUsers = users.length;

    return [
      { name: 'Total Products', value: totalProducts, icon: <InventoryIcon /> },
      { name: 'Total Value', value: `${totalValue.toFixed(2)}`, icon: <TrendingUpIcon /> },
      { name: 'Low Stock', value: lowStock, icon: <InventoryIcon /> },
      { name: 'Total Users', value: totalUsers, icon: <PeopleIcon /> }
    ];
  };

  const getCategoryData = () => {
    const categoryCount = {};
    products.forEach(product => {
      const name = product.category?.name || 'Uncategorized';
      categoryCount[name] = (categoryCount[name] || 0) + 1;
    });

    return Object.entries(categoryCount).map(([name, value]) => ({
      name,
      value,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`
    }));
  };

  const productColumns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Product Name', width: 200, flex: 1 },
    {
      field: 'category',
      headerName: 'Category',
      width: 150,
      valueGetter: (params) => params?.row?.category?.name || 'Uncategorized'
    },
    {
      field: 'price',
      headerName: 'Price',
      width: 100,
      renderCell: (params) => params?.row ? `$${params.row.price || 0}` : '$0'
    },
    { field: 'stock', headerName: 'Stock', width: 100 },
    { field: 'homePosition', headerName: 'Position', width: 110 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        params?.row ? (
          <Box>
            <IconButton onClick={() => handleOpenDialog('product', params.row)} color="primary">
              <EditIcon />
            </IconButton>
            <IconButton onClick={() => handleDeleteProduct(params.row.id)} color="error">
              <DeleteIcon />
            </IconButton>
          </Box>
        ) : null
      )
    }
  ];

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, color: '#1976d2', fontWeight: 'bold' }}>
        Admin Dashboard
      </Typography>

      {notification && (
        <Alert severity={notification.includes('Error') ? 'error' : 'success'} sx={{ mb: 2 }}>
          {notification}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {getProductStats().map((stat, index) => (
          <Grid size={{ xs: 12, md: 3 }} key={index}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6">{stat.name}</Typography>
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ fontSize: 40 }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ width: '100%', mb: 2 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab icon={<DashboardIcon />} label="Overview" />
          <Tab icon={<InventoryIcon />} label="Products" />
          <Tab icon={<CategoryIcon />} label="Categories" />
          <Tab icon={<PeopleIcon />} label="Users" />
          <Tab icon={<CategoryIcon />} label="Positions" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Products by Category</Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={getCategoryData()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {getCategoryData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Stock Levels</Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={products.slice(0, 10)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="stock" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ mb: 2 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog('product')}
              sx={{ background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)' }}
            >
              Add New Product
            </Button>
          </Box>
          <div style={{ height: 400, width: '100%' }}>
            <DataGrid
              rows={products}
              columns={productColumns}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              checkboxSelection
              disableSelectionOnClick
            />
          </div>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6">Categories Management</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog('category')}
            sx={{ mt: 2, mb: 2 }}
          >
            Add New Category
          </Button>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell>{cat.id}</TableCell>
                    <TableCell>{cat.name}</TableCell>
                    <TableCell>{cat.description}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleOpenDialog('category', cat)} color="primary">
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <Typography variant="h6">Users Management</Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Username</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.active ? 'Active' : 'Inactive'}
                        color={user.active ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        <TabPanel value={tabValue} index={4}>
          <Typography variant="h6" sx={{ mb: 2 }}>Manage Product Positions by Category</Typography>
          {categories.map((cat) => {
            const prods = (products || []).filter(p => p.category?.id === cat.id).sort((a,b) => (a.homePosition ?? 0) - (b.homePosition ?? 0) || a.name.localeCompare(b.name));
            return (
              <Accordion key={cat.id} sx={{ mb: 1 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography sx={{ fontWeight: 600 }}>{cat.name} ({prods.length})</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {prods.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">No products in this category.</Typography>
                  ) : (
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell>Current Position</TableCell>
                          <TableCell>New Position</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {prods.map((p) => (
                          <TableRow key={p.id}>
                            <TableCell>{p.name}</TableCell>
                            <TableCell>{p.homePosition ?? 0}</TableCell>
                            <TableCell>
                              <TextField
                                size="small"
                                type="number"
                                value={posEdits[p.id] !== undefined ? posEdits[p.id] : (p.homePosition ?? 0)}
                                onChange={(e) => setPosEdits(prev => ({ ...prev, [p.id]: e.target.value }))}
                                sx={{ width: 120 }}
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton color="primary" onClick={async () => {
                                try {
                                  const newPos = Number(posEdits[p.id] ?? p.homePosition ?? 0);
                                  await api.put(`/api/products/${p.id}`, { ...p, homePosition: newPos, category: p.category ? { id: p.category.id } : null });
                                  setNotification('Position updated');
                                  fetchAllData();
                                } catch (e) {
                                  setNotification('Error updating position');
                                }
                              }}>
                                <SaveIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </AccordionDetails>
              </Accordion>
            );
          })}
        </TabPanel>
      </Paper>

      {/* Product Dialog */}
      <Dialog open={openDialog && dialogType === 'product'} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingItem ? 'Edit Product' : 'Add New Product'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Product Name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Category"
                select
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                margin="normal"
              >
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Price"
                type="number"
                value={productForm.price}
                onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Stock"
                type="number"
                value={productForm.stock}
                onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Position (homePosition)"
                type="number"
                value={productForm.homePosition}
                onChange={(e) => setProductForm({ ...productForm, homePosition: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>Image Upload</Typography>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e.target.files[0], 'imageUrl')}
                sx={{ display: 'none' }}
                id="image-upload"
              />
              <label htmlFor="image-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  fullWidth
                >
                  Upload Image
                </Button>
              </label>
              {productForm.imageUrl && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Current: {productForm.imageUrl}
                </Typography>
              )}
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>High Resolution Image Upload</Typography>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e.target.files[0], 'highResImageUrl')}
                sx={{ display: 'none' }}
                id="highres-image-upload"
              />
              <label htmlFor="highres-image-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  fullWidth
                >
                  Upload High-Res Image
                </Button>
              </label>
              {productForm.highResImageUrl && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Current: {productForm.highResImageUrl}
                </Typography>
              )}
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>Video Upload</Typography>
              <Input
                type="file"
                accept="video/*"
                onChange={(e) => handleFileUpload(e.target.files[0], 'videoUrl')}
                sx={{ display: 'none' }}
                id="video-upload"
              />
              <label htmlFor="video-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  fullWidth
                >
                  Upload Video
                </Button>
              </label>
              {productForm.videoUrl && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Current: {productForm.videoUrl}
                </Typography>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleProductSubmit} variant="contained">
            {editingItem ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Category Dialog */}
      <Dialog open={openDialog && dialogType === 'category'} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingItem ? 'Edit Category' : 'Add New Category'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Category Name"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={categoryForm.description}
                onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                margin="normal"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleCategorySubmit} variant="contained">
            {editingItem ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default ModernAdminDashboard;
