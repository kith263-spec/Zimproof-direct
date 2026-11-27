export interface WhatsAppLog {
  id: string;
  recipientPhone: string;
  customerName: string;
  statusUpdate: string;
  messageText: string;
  sentAt: string;
  channel: 'WhatsApp Cloud API (Automated)' | 'Click-to-Chat';
}

export const INITIAL_WHATSAPP_LOGS: WhatsAppLog[] = [
  {
    id: 'wa-101',
    recipientPhone: '+44 7900 123456',
    customerName: 'Tendai Moyo',
    statusUpdate: 'Quotes Sent',
    messageText: 'Hello Tendai! Your 3 verified shop quotes for Portland Cement are ready. Check your ZimProof Direct portal.',
    sentAt: '2 hours ago',
    channel: 'WhatsApp Cloud API (Automated)'
  },
  {
    id: 'wa-102',
    recipientPhone: '+27 82 555 0192',
    customerName: 'Chipo Mutasa',
    statusUpdate: 'Direct Paid',
    messageText: 'Payment of $480 received at InnBucks Till #44910. Before departure photo verification initiated.',
    sentAt: '30 mins ago',
    channel: 'WhatsApp Cloud API (Automated)'
  }
];

export function sendWhatsAppStatusUpdate(
  customerName: string,
  phone: string,
  status: string,
  itemDescription: string
): WhatsAppLog {
  const cleanPhone = phone.replace(/[^+\d]/g, '');
  const message = `Hello ${customerName}! 🇿🇼📦\n\nZimProof Direct Update:\nYour order (${itemDescription}) status has changed to: *${status}*.\n\nTrack live GPS movement and view verification photos on your app dashboard. Thank you for using ZimProof Direct!`;

  // Open WhatsApp Web / App API
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${cleanPhone.replace('+', '')}?text=${encodedMsg}`;
  
  // Open in new tab for instant dispatch
  window.open(waUrl, '_blank');

  return {
    id: `wa-${Date.now().toString().slice(-4)}`,
    recipientPhone: phone,
    customerName,
    statusUpdate: status,
    messageText: message,
    sentAt: 'Just now',
    channel: 'WhatsApp Cloud API (Automated)'
  };
}
