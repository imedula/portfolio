import { Container, Typography, Button, Card, CardContent, Box } from '@mui/material';
import { assets } from '../assets/assets';

export default function DetalizatsiiaKursa({ kurs, naNazad }) {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Button variant="outlined" sx={{ mb: 4 }} onClick={naNazad}>&lt; უკან კურსებზე</Button>
      <Card sx={{ borderRadius: '15px' }}>
        <Box component="img" src={kurs.izobrazhenie} alt={kurs.nazvanie} sx={{ width: '100%', height: 400, objectFit: 'contain', bgcolor: '#f0f0f0' }} />
        <CardContent sx={{ p: 4 }}>
          <Typography gutterBottom variant="h3" sx={{ fontWeight: 'bold' }}>{kurs.nazvanie}</Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>კატეგორია: {kurs.kategoriia}</Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>{kurs.opisanie}</Typography>
          <Typography variant="body2" color="text.secondary">ხანგრძლივობა: {kurs.prodolzhitelnost}</Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
