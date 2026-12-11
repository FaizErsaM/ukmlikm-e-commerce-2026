// WhatsApp helper for UKM LIKM Platform Frontend
export const DEFAULT_LIKM_WA = "6285163657003";

export function normalizeWhatsAppNumber(phone?: string): string {
  let clean = (phone || '').replace(/[^0-9]/g, '');
  if (clean.startsWith('08')) {
    clean = '62' + clean.slice(1);
  }
  return clean.length >= 10 ? clean : DEFAULT_LIKM_WA;
}

export function getOfficialWa(): string {
  const storedOrg = localStorage.getItem('yayasan_org_profile');
  if (storedOrg) {
    try {
      const parsed = JSON.parse(storedOrg);
      if (parsed.phone) {
        return normalizeWhatsAppNumber(parsed.phone);
      }
    } catch (e) {
      // Fallback
    }
  }
  return DEFAULT_LIKM_WA;
}

export function rupiahFormat(num: number): string {
  return "Rp " + num.toLocaleString("id-ID");
}

export function openWhatsAppProductOrder(
  productName: string,
  price: number,
  sellerName?: string,
  customerName?: string,
  contactPhone?: string
) {
  const text = `Halo Pengurus UKM LIKM UIN SGD Bandung 👋

Saya bermaksud memesan *Produk Mitra Binaan LIKM*:
📦 *Produk:* ${productName}
💵 *Harga:* ${rupiahFormat(price)}
🏪 *Mitra / Pelapak:* ${sellerName || 'UKM LIKM'}
${customerName ? `👤 *Pemesan:* ${customerName}\n` : ''}
Mohon informasi ketersediaan stok dan petunjuk pembayarannya. Terima kasih!`;

  const url = `https://wa.me/${normalizeWhatsAppNumber(contactPhone)}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

export function openWhatsAppAdminCooperation(productName?: string, sellerName?: string) {
  const text = productName
    ? `Halo Pengurus UKM LIKM UIN SGD Bandung 👋\n\nSaya bermaksud mengajukan *Kerjasama & Kemitraan Usaha* terkait produk mitra:\n📦 *Produk:* ${productName}\n🏪 *Mitra / Pelapak:* ${sellerName || 'UKM LIKM'}\n\nMohon informasi mekanisme kerjasama / kolaborasinya. Terima kasih!`
    : `Halo Pengurus UKM LIKM UIN SGD Bandung 👋\n\nSaya bermaksud mengajukan *Kerjasama & Kemitraan Produk Mitra LIKM* (pemasaran, konsinyasi, pasokan, atau kolaborasi usaha).\n\nMohon informasi mengenai mekanisme kerjasama dengan Admin Pengurus LIKM. Terima kasih!`;

  const url = `https://wa.me/${getOfficialWa()}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

export function openWhatsAppEventInquiry(eventTitle: string, eventDate: string) {
  const text = `Halo Pengurus UKM LIKM UIN SGD Bandung 👋

Saya tertarik untuk mendaftar / bertanya mengenai *Event LIKM*:
📅 *Event:* ${eventTitle}
📆 *Tanggal:* ${eventDate}

Mohon informasi pendaftaran dan persyaratannya. Terima kasih!`;

  const url = `https://wa.me/${getOfficialWa()}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

export function openWhatsAppGeneralConsultation(customText?: string) {
  const text = customText || `Halo Pengurus UKM LIKM UIN SGD Bandung 👋

Saya ingin berkonsultasi mengenai inkubasi bisnis / pendaftaran kemitraan produk / program kerja UKM LIKM.`;

  const url = `https://wa.me/${getOfficialWa()}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}
