'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Box, Container, Typography, Paper, TextField, MenuItem, Button, Stack,
  FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, FormHelperText,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneIcon from '@mui/icons-material/Phone';
import { allCourses } from '@/data/courses';
import { site, telHref } from '@/data/site';
import { palette } from '@/theme/palette';
import { sectionPy } from '@/theme/layout';

type Values = {
  name: string; phone: string; email: string; city: string; course: string;
  mode: string; language: string; timing: string; message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const GUIDE = 'guidance';
const timings = ['Morning', 'Afternoon', 'Evening'];

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 3) e.name = 'Please enter your full name';
  if (!/^\+?\d{10,15}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid phone number, for example 0303 0017672';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address';
  if (!v.course) e.course = 'Please choose a course';
  if (!v.mode) e.mode = 'Please choose how you want to attend';
  return e;
};

const courseTitle = (slug: string) =>
  slug === GUIDE ? 'Not sure yet, need guidance' : allCourses.find((c) => c.slug === slug)?.title ?? '';

const buildMessage = (v: Values) =>
  [
    `Assalam o Alaikum, I want to enroll at ${site.name}.`,
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email ? `Email: ${v.email.trim()}` : '',
    v.city ? `City: ${v.city.trim()}` : '',
    `Course: ${courseTitle(v.course)}`,
    `Class type: ${v.mode}`,
    `Language: ${v.language}`,
    `Preferred timing: ${v.timing}`,
    v.message ? `Message: ${v.message.trim()}` : '',
  ].filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== '')).join('\n');

export default function EnrollForm() {
  const initialCourse = useSearchParams().get('course') ?? '';
  const valid = allCourses.some((c) => c.slug === initialCourse) ? initialCourse : '';
  const [values, setValues] = useState<Values>({
    name: '', phone: '', email: '', city: '', course: valid,
    mode: '', language: 'Urdu', timing: 'Morning', message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof Values) => (value: string) => {
    setValues((s) => ({ ...s, [k]: value }));
    setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const whatsappUrl = () => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildMessage(values))}`;
  const mailUrl = () =>
    `mailto:${site.email}?subject=${encodeURIComponent(`Enrollment request: ${courseTitle(values.course)}`)}&body=${encodeURIComponent(buildMessage(values))}`;

  const submit = () => {
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSubmitted(true);
    window.open(whatsappUrl(), '_blank', 'noopener');
  };

  const reset = () => {
    setValues({ name: '', phone: '', email: '', city: '', course: '', mode: '', language: 'Urdu', timing: 'Morning', message: '' });
    setSubmitted(false);
  };

  return (
    <Box sx={{ py: sectionPy, bgcolor: palette.bgSoft }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 4, alignItems: 'start', gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' } }}>
          {submitted ? (
            <Paper sx={{ p: { xs: 3, md: 6 }, textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}>
              <CheckCircleIcon sx={{ fontSize: 72, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Thank you, {values.name.trim().split(' ')[0]}</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>
                Your enrollment request for <b>{courseTitle(values.course)}</b> is ready.
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                We opened WhatsApp with your details. Press send there so our team receives them, and we will contact you about the current batch.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
                <Button variant="contained" size="large" startIcon={<WhatsAppIcon />} href={whatsappUrl()} target="_blank" rel="noopener">
                  Open WhatsApp again
                </Button>
                <Button variant="outlined" size="large" startIcon={<EmailIcon />} href={mailUrl()}>Send by email</Button>
              </Stack>
              <Button sx={{ mt: 3 }} onClick={reset}>Submit another request</Button>
            </Paper>
          ) : (
            <Paper component="div" sx={{ p: { xs: 3, md: 5 }, boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Admission form</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>Fields marked with * are required.</Typography>

              <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <TextField label="Full name *" value={values.name} onChange={(e) => set('name')(e.target.value)} error={!!errors.name} helperText={errors.name} />
                <TextField label="Phone / WhatsApp *" value={values.phone} onChange={(e) => set('phone')(e.target.value)} error={!!errors.phone} helperText={errors.phone} />
                <TextField label="Email (optional)" value={values.email} onChange={(e) => set('email')(e.target.value)} error={!!errors.email} helperText={errors.email} />
                <TextField label="City (optional)" value={values.city} onChange={(e) => set('city')(e.target.value)} />
                <TextField select label="Course *" value={values.course} onChange={(e) => set('course')(e.target.value)} error={!!errors.course} helperText={errors.course} sx={{ gridColumn: { sm: '1 / -1' } }}>
                  {allCourses.map((c) => <MenuItem key={c.slug} value={c.slug}>{c.title}</MenuItem>)}
                  <MenuItem value={GUIDE}>Not sure yet, need guidance</MenuItem>
                </TextField>
                <TextField select label="Preferred language" value={values.language} onChange={(e) => set('language')(e.target.value)}>
                  <MenuItem value="Urdu">Urdu</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                </TextField>
                <TextField select label="Preferred timing" value={values.timing} onChange={(e) => set('timing')(e.target.value)}>
                  {timings.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </TextField>
                <FormControl error={!!errors.mode} sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <FormLabel>How do you want to attend? *</FormLabel>
                  <RadioGroup row value={values.mode} onChange={(e) => set('mode')(e.target.value)}>
                    <FormControlLabel value="Online" control={<Radio />} label="Online" />
                    <FormControlLabel value="In-person (Kasur)" control={<Radio />} label="In-person (Kasur)" />
                  </RadioGroup>
                  {errors.mode && <FormHelperText>{errors.mode}</FormHelperText>}
                </FormControl>
                <TextField label="Message (optional)" multiline rows={4} value={values.message} onChange={(e) => set('message')(e.target.value)} sx={{ gridColumn: { sm: '1 / -1' } }} />
              </Box>

              <Button variant="contained" size="large" fullWidth startIcon={<WhatsAppIcon />} onClick={submit} sx={{ mt: 4, py: 1.5 }}>
                Submit and send on WhatsApp
              </Button>
              <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: 'text.secondary', mt: 1.5 }}>
                Your details open in WhatsApp so you can send them to our admissions team.
              </Typography>
            </Paper>
          )}

          <Box sx={{ display: 'grid', gap: 3 }}>
            <Paper sx={{ p: 3, bgcolor: 'primary.main', color: 'white' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Early enrollment offers</Typography>
              <Typography variant="body2" sx={{ opacity: 0.92 }}>
                Selected batches have offered up to 30% off course fees and 50% off registration. Ask our team about the current batch.
              </Typography>
            </Paper>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Prefer to talk?</Typography>
              <Stack spacing={1.5}>
                {site.phones.map((p) => (
                  <Button key={p} variant="outlined" startIcon={<PhoneIcon />} href={telHref(p)}>{p}</Button>
                ))}
                <Button variant="outlined" startIcon={<EmailIcon />} href={`mailto:${site.email}`} sx={{ textTransform: 'none' }}>{site.email}</Button>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>{site.address}</Typography>
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
