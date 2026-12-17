import React, { useState, useMemo } from 'react';
import { Container, Typography, Grid, Box, Card, CardContent, CardActions, Button } from '@mui/material';
import { assets } from "../assets/assets";

const курсы = [
  { id: 1, nazvanie: 'ამორტიზატორის დიაგნოსტიკა', opisanie: 'თქვენ შეისწავლით თუ როგორ ხდება დაზიანებული ამორტიზატორის დიაგნოსტიკა და შეფასება', izobrazhenie: assets.diagnostic, kategoriia: 'დიაგნოსტიკა', prodolzhitelnost: '2 საათი' },
  { id: 2, nazvanie: 'ამორტიზატორის დატენვა', opisanie: 'სიღრმისეული შესწავლა თუ რა იგულისხმება ამორტიზატორის დატენვაში', izobrazhenie: assets.amort, kategoriia: 'დატენვა', prodolzhitelnost: '2 საათი' },
  { id: 3, nazvanie: 'ამორტიზატორის რემონტი', opisanie: 'თქვენ შეისწავლით თეურიულ ნაწილს თუ რას გულისხმობს რემონტი', izobrazhenie: assets.repair, kategoriia: 'რემონტი', prodolzhitelnost: '4 საათი' },
];

export default function SpisokKursov({ obrabotatVyborKursa }) {
  const [poiskovyiZapros, setPoiskovyiZapros] = useState('');
  const [vybrannaiaKategoriia, setVybrannaiaKategoriia] = useState('');

  const kategorii = useMemo(() => ['ყველა', ...new Set(курсы.map(k => k.kategoriia))], []);

  const filtrovannyeKursy = useMemo(() => 
    курсы.filter(kurs => {
      const sovpadaetPoisk = kurs.nazvanie.toLowerCase().includes(poiskovyiZapros.toLowerCase());
      const sovpadaetKategoriia = vybrannaiaKategoriia === '' || vybrannaiaKategoriia === 'ყველა' || kurs.kategoriia === vybrannaiaKategoriia;
      return sovpadaetPoisk && sovpadaetKategoriia;
    }), [poiskovyiZapros, vybrannaiaKategoriia]
  );

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" align="center" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        ჩვენი კურსები
      </Typography>
      <Grid container spacing={2} sx={{ display: 'flex', flexWrap: 'nowrap', overflowX: 'auto', py: 2 }}>
        {filtrovannyeKursy.map(kurs => (
          <Box key={kurs.id} sx={{ minWidth: 300, flex: '0 0 auto', mr: 2 }}>
            <Card sx={{ height: 400, display: 'flex', flexDirection: 'column', borderRadius: '15px', overflow: 'hidden' }}>
              <Box 
                component="img"
                src={kurs.izobrazhenie}
                alt={kurs.nazvanie}
                sx={{ width: '100%', height: 200, objectFit: 'contain', bgcolor: '#f0f0f0' }}
              />
              <CardContent sx={{ flexGrow: 1, p: 2 }}>
                <Typography gutterBottom variant="h6" sx={{ fontWeight: 'bold' }}>
                  {kurs.nazvanie}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {kurs.opisanie}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', p: 1 }}>
                <Button
                  size="medium"
                  variant="contained"
                  sx={{ borderRadius: '20px' }}
                  onClick={() => obrabotatVyborKursa(kurs)}
                >
                  დეტალურად
                </Button>
              </CardActions>
            </Card>
          </Box>
        ))}
      </Grid>
    </Container>
  );
}
