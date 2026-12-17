import React, { useState } from 'react';
import { IconButton, Avatar, Tooltip, Menu, MenuItem, Typography } from '@mui/material';
import AuthForm from './AuthForm';

export default function ProfileMenu({ user, setUser }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authType, setAuthType] = useState('login');

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    handleClose();
  };

  const openAuth = (type) => {
    setAuthType(type);
    setAuthOpen(true);
    handleClose();
  };

  return (
    <>
      <Tooltip title="მომხმარებელი">
        <IconButton onClick={handleOpen} sx={{ p: 0 }}>
          <Avatar alt={user?.name || "User"} src="/static/images/avatar/2.jpg" />
        </IconButton>
      </Tooltip>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {user ? (
          <>
            <MenuItem onClick={handleClose}><Typography>პროიფილი</Typography></MenuItem>
            <MenuItem onClick={handleClose}><Typography>პარამეტრები</Typography></MenuItem>
            <MenuItem onClick={handleLogout}><Typography>გასვლა</Typography></MenuItem>
          </>
        ) : (
          <>
            <MenuItem onClick={() => openAuth('login')}><Typography>ავტორიზაცია</Typography></MenuItem>
            <MenuItem onClick={() => openAuth('register')}><Typography>რეგისტრაცია</Typography></MenuItem>
          </>
        )}
      </Menu>

      {authOpen && <AuthForm type={authType} setOpen={setAuthOpen} setUser={setUser} />}
    </>
  );
}
