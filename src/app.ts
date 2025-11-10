import { Client, Message } from 'whatsapp-web.js';
import qrcode from 'qrcode-terminal';

const client = new Client({});

client.once('ready', () => {
  console.log('Client is ready!');
});

client.on('qr', (qr) => {
  qrcode.generate(qr, { small: true });
});

client.on('message_create', (message: Message) => {
  if (message.id.fromMe) return;
  console.log(message);

  // client.sendMessage(message.from, 'pong');
  // message.reply('pong');
});

client.initialize();
