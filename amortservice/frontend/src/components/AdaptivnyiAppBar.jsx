import React, { useState } from 'react';
import {
  AppBar, Box, Toolbar, IconButton, Typography,
  Menu, MenuItem, Container, Button
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { assets } from "../assets/assets";
import ProfileMenu from './ProfileMenu';

const stranitsy = ['კურსები', 'ჩვენს შესახებ', 'ბლოგი'];

export default function AdaptivnyiAppBar({ onOpenAbout, user, setUser }) {
  const [punktNavigatsii, setPunktNavigatsii] = useState(null);

  const handleOpenNav = (event) => setPunktNavigatsii(event.currentTarget);
  const handleCloseNav = () => setPunktNavigatsii(null);

  const handleClickNav = (stranitsa) => {
    if (stranitsa === 'ჩვენს შესახებ' && onOpenAbout) onOpenAbout();
    handleCloseNav();
  };

  return (
    <AppBar position="fixed" sx={{ bgcolor: '#9acd32' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box component="img" src={assets.logo} alt="logo" sx={{ maxWidth: 100, maxHeight: 100, mr: 2 }} />

          {/* Навигация для маленьких экранов */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton size="large" onClick={handleOpenNav} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu anchorEl={punktNavigatsii} open={Boolean(punktNavigatsii)} onClose={handleCloseNav}>
              {stranitsy.map((stranitsa) => (
                <MenuItem key={stranitsa} onClick={() => handleClickNav(stranitsa)}>
                  <Typography textAlign="center">{stranitsa}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Навигация для больших экранов */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {stranitsy.map((stranitsa) => (
              <Button key={stranitsa} onClick={() => handleClickNav(stranitsa)} sx={{ my: 2, color: 'white' }}>
                {stranitsa}
              </Button>
            ))}
          </Box>

          {/* Меню пользователя */}
          <Box sx={{ flexGrow: 0 }}>
            <ProfileMenu user={user} setUser={setUser} />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
