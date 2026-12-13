'use client';
import { useEffect, useRef, useState } from 'react';
import { Box, Fab, Paper, Typography, IconButton, InputBase, Button, Zoom, Stack } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { site } from '@/data/site';
import { palette } from '@/theme/palette';
import { getReply, greeting, type BotAction } from './botLogic';

type Msg = { id: number; from: 'bot' | 'user'; text: string; actions?: BotAction[] };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ id: 0, from: 'bot', ...greeting }]);
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing, open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: t }]);
    setInput('');
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: 'bot', ...getReply(t) }]);
      setTyping(false);
    }, 500);
  };

  const onAction = (a: BotAction) => {
    if (a.say) send(a.say);
  };

  return (
    <>
      <Zoom in={open} unmountOnExit>
        <Paper
          elevation={8}
          role="dialog"
          aria-label={`${site.short} chat assistant`}
          sx={{
            position: 'fixed',
            zIndex: 1300,
            right: { xs: 0, sm: 24 },
            bottom: { xs: 0, sm: 96 },
            width: { xs: '100%', sm: 380 },
            height: { xs: '100dvh', sm: 560 },
            maxHeight: { sm: 'calc(100dvh - 120px)' },
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: { xs: 0, sm: 4 },
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2, bgcolor: 'primary.main', color: 'white' }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SmartToyIcon />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 700, lineHeight: 1.2 }}>{site.short} Assistant</Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>Ask about courses, fees and admission</Typography>
            </Box>
            <IconButton onClick={() => setOpen(false)} aria-label="close chat" sx={{ color: 'white' }}>
              <CloseIcon />
            </IconButton>
          </Stack>

          <Box sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: palette.bgSoft, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {messages.map((m) => (
              <Box key={m.id} sx={{ alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
                <Box
                  sx={{
                    px: 1.75,
                    py: 1.1,
                    borderRadius: 3,
                    borderBottomRightRadius: m.from === 'user' ? 4 : 12,
                    borderBottomLeftRadius: m.from === 'bot' ? 4 : 12,
                    bgcolor: m.from === 'user' ? 'primary.main' : 'white',
                    color: m.from === 'user' ? 'white' : 'text.primary',
                    boxShadow: m.from === 'bot' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                    whiteSpace: 'pre-line',
                    fontSize: 14,
                    lineHeight: 1.5,
                  }}
                >
                  {m.text}
                </Box>
                {m.actions && (
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, mt: 1 }}>
                    {m.actions.map((a) =>
                      a.href ? (
                        <Button
                          key={a.label}
                          size="small"
                          variant="contained"
                          startIcon={a.href.includes('wa.me') ? <WhatsAppIcon /> : undefined}
                          href={a.href}
                          target={a.href.startsWith('tel:') ? undefined : '_blank'}
                          rel="noopener noreferrer"
                          sx={{ borderRadius: 5, py: 0.5, px: 1.75, fontSize: 13 }}
                        >
                          {a.label}
                        </Button>
                      ) : (
                        <Button
                          key={a.label}
                          size="small"
                          variant="outlined"
                          onClick={() => onAction(a)}
                          sx={{ borderRadius: 5, py: 0.5, px: 1.75, fontSize: 13, bgcolor: 'white' }}
                        >
                          {a.label}
                        </Button>
                      )
                    )}
                  </Stack>
                )}
              </Box>
            ))}
            {typing && (
              <Box sx={{ alignSelf: 'flex-start', px: 1.75, py: 1, borderRadius: 3, bgcolor: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', color: 'text.secondary', fontSize: 14 }}>
                typing…
              </Box>
            )}
            <div ref={endRef} />
          </Box>

          <Stack
            direction="row"
            component="div"
            sx={{ alignItems: 'center', p: 1.5, gap: 1, borderTop: 1, borderColor: 'divider', bgcolor: 'white' }}
          >
            <InputBase
              fullWidth
              placeholder="Type your question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  send(input);
                }
              }}
              inputProps={{ 'aria-label': 'chat message' }}
              sx={{ px: 1.5, py: 0.5, bgcolor: palette.bgSoft, borderRadius: 5 }}
            />
            <IconButton color="primary" onClick={() => send(input)} disabled={!input.trim() || typing} aria-label="send message">
              <SendIcon />
            </IconButton>
          </Stack>
        </Paper>
      </Zoom>

      <Fab
        color="primary"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'close chat' : 'open chat'}
        sx={{ position: 'fixed', zIndex: 1301, right: 24, bottom: 24, display: { xs: open ? 'none' : 'flex', sm: 'flex' } }}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </Fab>
    </>
  );
}
