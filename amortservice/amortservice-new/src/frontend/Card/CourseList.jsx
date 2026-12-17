import React from 'react';
import { Container, Grid, Card, CardContent, Typography, CardMedia } from '@mui/material';

// Pust' u nas budut dannye dlia neskol'kikh kursov
const courses = [
  { id: 1, title: 'Vvedenie v React', image: 'https://via.placeholder.com/150', description: 'Izuchite osnovy React s nulya.' },
  { id: 2, title: 'Osvoenie JavaScript', image: 'https://via.placeholder.com/150', description: 'Glubokoe pogruzhenie v JavaScript i ES6.' },
  { id: 3, title: 'Oformlenie s CSS-in-JS', image: 'https://via.placeholder.com/150', description: 'Nauka stilizatsii React komponentov.' },
];

const CourseList = () => {
  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        {courses.map((course) => (
          <Grid item key={course.id} xs={12} sm={6} md={4}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={course.image}
                alt={course.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {course.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {course.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default CourseList;