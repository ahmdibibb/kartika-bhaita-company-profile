import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    description:
      'Kelola informasi perusahaan, beranda, tentang kami, dan pengaturan SEO default.',
    group: 'Pengaturan'
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'company',
          label: 'Company',
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Nama perusahaan',
              admin: {
                description: 'Nama resmi yang digunakan di seluruh website.'
              },
              defaultValue: 'PT Kartika Bhaita',
              required: true
            },
            {
              name: 'shortName',
              type: 'text',
              label: 'Nama singkat',
              admin: {
                description:
                  'Nama singkat untuk tampilan yang lebih ringkas. Contoh: di judul tab browser.',
                placeholder: 'Contoh: Kartika Bhaita'
              },
              defaultValue: 'Kartika Bhaita'
            },
            {
              name: 'legalName',
              type: 'text',
              label: 'Nama legal',
              admin: {
                description:
                  'Nama sesuai akta perusahaan, jika berbeda dari nama yang digunakan sehari-hari.'
              }
            },
            {
              name: 'establishedYear',
              type: 'number',
              label: 'Tahun berdiri',
              admin: {
                description: 'Tahun perusahaan resmi didirikan.'
              },
              min: 1900,
              max: 2200
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Deskripsi perusahaan',
              admin: {
                description: 'Deskripsi umum tentang perusahaan.',
                placeholder:
                  'Contoh: Perusahaan konstruksi yang berpengalaman dalam bidang pembangunan gedung dan infrastruktur.'
              }
            },
            {
              name: 'logo',
              type: 'upload',
              label: 'Logo perusahaan',
              admin: {
                description:
                  'Logo utama perusahaan. Disarankan format PNG dengan latar transparan.'
              },
              relationTo: 'media'
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'Alamat',
              admin: {
                description: 'Alamat kantor yang ditampilkan di website.',
                placeholder:
                  'Contoh: Jl. Jend. Sudirman No. 123\nJakarta Selatan 12345'
              }
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  label: 'Email',
                  admin: {
                    placeholder: 'Contoh: info@kartikabhaita.com',
                    width: '50%'
                  }
                },
                {
                  name: 'phone',
                  type: 'text',
                  label: 'Telepon',
                  admin: {
                    placeholder: 'Contoh: (021) 1234567',
                    width: '50%'
                  }
                }
              ]
            },
            {
              name: 'whatsapp',
              type: 'text',
              label: 'Nomor WhatsApp',
              admin: {
                description:
                  'Nomor WhatsApp dengan format internasional. Digunakan untuk tombol WhatsApp di website.',
                placeholder: 'Contoh: +6281234567890'
              }
            },
            {
              name: 'whatsappEnabled',
              type: 'checkbox',
              label: 'Aktifkan WhatsApp',
              admin: {
                description:
                  'Matikan untuk menyembunyikan tombol WhatsApp di website.'
              },
              defaultValue: true
            },
            {
              name: 'whatsappMessage',
              type: 'textarea',
              label: 'Pesan awal WhatsApp',
              admin: {
                description:
                  'Pesan yang otomatis terisi saat pengunjung mengklik tombol WhatsApp di website.',
                placeholder:
                  'Contoh: Halo, saya tertarik untuk berdiskusi tentang proyek konstruksi.'
              }
            },
            {
              name: 'workingHours',
              type: 'text',
              label: 'Jam operasional',
              admin: {
                description: 'Jam operasional kantor yang ditampilkan di website.',
                placeholder: 'Contoh: Senin - Jumat, 08:00 - 17:00 WIB'
              }
            },
            {
              name: 'companyProfileIndonesia',
              type: 'upload',
              label: 'Profil perusahaan (PDF)',
              admin: {
                description:
                  'File PDF profil perusahaan yang bisa diunduh pengunjung dari website. Digunakan untuk halaman Indonesia dan English.'
              },
              relationTo: 'media'
            },
            {
              name: 'companyProfileEnglish',
              type: 'upload',
              label: 'Profil perusahaan Bahasa Inggris (legacy)',
              admin: {
                hidden: true
              },
              relationTo: 'media'
            },
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Media sosial',
              admin: {
                description:
                  'Tambahkan akun media sosial perusahaan. Ikon media sosial akan tampil di bagian bawah website.'
              },
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  label: 'Platform',
                  options: [
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'YouTube', value: 'youtube' },
                    { label: 'Lainnya', value: 'other' }
                  ],
                  required: true
                },
                {
                  name: 'label',
                  type: 'text',
                  label: 'Label',
                  admin: {
                    description:
                      'Nama tampilan opsional. Jika dikosongkan, akan menggunakan nama platform.',
                    placeholder: 'Contoh: @kartikabhaita'
                  }
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  admin: {
                    placeholder: 'Contoh: https://www.linkedin.com/company/kartikabhaita'
                  },
                  required: true
                }
              ]
            }
          ]
        },
        {
          name: 'homepage',
          label: 'Homepage',
          fields: [
            {
              name: 'hero',
              type: 'group',
              label: 'Bagian utama (Hero)',
              admin: {
                description:
                  'Bagian paling atas halaman utama ?" yang pertama kali dilihat pengunjung saat membuka website.'
              },
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Label kecil',
                  admin: {
                    placeholder: 'Contoh: Sejak 1995'
                  }
                },
                {
                  name: 'title',
                  type: 'textarea',
                  label: 'Judul utama',
                  admin: {
                    placeholder: 'Contoh: Membangun Masa Depan dengan Kualitas Terbaik'
                  },
                  required: true
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Deskripsi',
                  admin: {
                    placeholder:
                      'Contoh: PT Kartika Bhaita adalah perusahaan konstruksi yang berpengalaman lebih dari 25 tahun.'
                  },
                  required: true
                },
                {
                  name: 'image',
                  type: 'upload',
                  label: 'Gambar hero',
                  admin: {
                    description:
                      'Gambar latar belakang di bagian hero. Disarankan resolusi minimal 1920-1080 piksel.'
                  },
                  relationTo: 'media'
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'primaryCtaLabel',
                      type: 'text',
                      label: 'Teks tombol utama',
                      admin: {
                        description:
                          'Teks yang tampil pada tombol utama hero di halaman depan.',
                        placeholder: 'Contoh: Lihat Proyek Kami',
                        width: '50%'
                      },
                      defaultValue: 'Lihat proyek'
                    },
                    {
                      name: 'primaryCtaUrl',
                      type: 'text',
                      label: 'URL tombol utama',
                      admin: {
                        description:
                          'Gunakan #projects agar tombol menggulir ke portofolio di halaman yang sama.',
                        placeholder: 'Contoh: #projects',
                        width: '50%'
                      },
                      defaultValue: '#projects'
                    }
                  ]
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'secondaryCtaLabel',
                      type: 'text',
                      label: 'Teks tombol kedua',
                      admin: {
                        description:
                          'Teks yang tampil pada tombol kedua hero di halaman depan.',
                        placeholder: 'Contoh: Hubungi Kami',
                        width: '50%'
                      },
                      defaultValue: 'Hubungi perusahaan'
                    },
                    {
                      name: 'secondaryCtaUrl',
                      type: 'text',
                      label: 'URL tombol kedua',
                      admin: {
                        description:
                          'Tautan tombol kedua, misalnya /contact untuk halaman kontak.',
                        placeholder: 'Contoh: /contact',
                        width: '50%'
                      },
                      defaultValue: '/contact'
                    }
                  ]
                }
              ]
            },
            {
              name: 'statistics',
              type: 'array',
              label: 'Statistik perusahaan',
              admin: {
                description:
                  'Angka-angka pencapaian perusahaan yang ditampilkan di halaman utama. Maksimal 4 item.'
              },
              maxRows: 4,
              fields: [
                {
                  name: 'value',
                  type: 'text',
                  label: 'Nilai',
                  admin: {
                    placeholder: 'Contoh: 500+'
                  },
                  required: true
                },
                {
                  name: 'label',
                  type: 'text',
                  label: 'Keterangan',
                  admin: {
                    placeholder: 'Contoh: Proyek Selesai'
                  },
                  required: true
                },
                {
                  name: 'note',
                  type: 'text',
                  label: 'Catatan',
                  admin: {
                    placeholder: 'Contoh: Per Desember 2025'
                  }
                }
              ]
            },
            {
              name: 'about',
              type: 'group',
              label: 'Tentang perusahaan',
              admin: {
                description:
                  'Bagian pengenalan singkat perusahaan di halaman utama. Biasanya berisi visi atau keunggulan perusahaan.'
              },
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Label kecil',
                  admin: {
                    placeholder: 'Contoh: Tentang Kami'
                  }
                },
                {
                  name: 'title',
                  type: 'textarea',
                  label: 'Judul',
                  admin: {
                    placeholder: 'Contoh: Berpengalaman Lebih dari 25 Tahun'
                  }
                },
                {
                  name: 'body',
                  type: 'textarea',
                  label: 'Deskripsi',
                  admin: {
                    placeholder:
                      'Contoh: PT Kartika Bhaita telah dipercaya oleh berbagai klien untuk mengerjakan proyek konstruksi skala besar.'
                  }
                },
                {
                  name: 'image',
                  type: 'upload',
                  label: 'Gambar',
                  admin: {
                    description: 'Gambar pendukung untuk bagian tentang perusahaan.'
                  },
                  relationTo: 'media'
                }
              ]
            },
            {
              name: 'contact',
              type: 'group',
              label: 'Ajakan kontak',
              admin: {
                description:
                  'Blok CTA di bagian bawah halaman depan (id #contact). Teks tombol hero kedua biasanya mengarah ke sini.'
              },
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Label kecil',
                  admin: {
                    placeholder: 'Contoh: Siap Bekerja Sama?'
                  }
                },
                {
                  name: 'title',
                  type: 'textarea',
                  label: 'Judul',
                  admin: {
                    placeholder: 'Contoh: Mari Diskusikan Proyek Anda'
                  }
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Deskripsi',
                  admin: {
                    placeholder:
                      'Contoh: Hubungi kami untuk konsultasi gratis mengenai kebutuhan konstruksi Anda.'
                  }
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'ctaLabel',
                      type: 'text',
                      label: 'Teks tombol',
                      admin: {
                        description: 'Teks tombol pada blok ajakan kontak halaman depan.',
                        placeholder: 'Contoh: Hubungi perusahaan',
                        width: '50%'
                      },
                      defaultValue: 'Hubungi perusahaan'
                    },
                    {
                      name: 'ctaUrl',
                      type: 'text',
                      label: 'URL tombol',
                      admin: {
                        description:
                          'Tujuan tombol, misalnya /contact atau /kontak sesuai tautan publik.',
                        placeholder: 'Contoh: /contact',
                        width: '50%'
                      },
                      defaultValue: '/contact'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: 'about',
          label: 'About',
          fields: [
            {
              name: 'visionTitle',
              type: 'text',
              label: 'Judul Visi',
              admin: {
                placeholder: 'Contoh: Visi Perusahaan'
              },
              defaultValue: 'Visi Perusahaan',
              required: true
            },
            {
              name: 'vision',
              type: 'textarea',
              label: 'Teks Visi',
              admin: {
                placeholder:
                  'Contoh: Menjadi perusahaan konstruksi terpercaya yang mengutamakan kualitas, keselamatan, dan integritas dalam setiap proyek.'
              },
              defaultValue:
                'Menjadi perusahaan konstruksi terpercaya yang mengutamakan kualitas, keselamatan, dan integritas dalam setiap proyek.',
              required: true
            },
            {
              name: 'missionTitle',
              type: 'text',
              label: 'Judul Misi',
              admin: {
                placeholder: 'Contoh: Misi Perusahaan'
              },
              defaultValue: 'Misi Perusahaan',
              required: true
            },
            {
              name: 'missions',
              type: 'array',
              label: 'Poin-poin Misi',
              admin: {
                description: 'Daftar misi perusahaan yang ingin dicapai.'
              },
              fields: [
                {
                  name: 'point',
                  type: 'textarea',
                  label: 'Poin Misi',
                  required: true
                }
              ]
            },
            {
              name: 'historyEyebrow',
              type: 'text',
              label: 'Label kecil Sejarah',
              admin: {
                placeholder: 'Contoh: Rekam Jejak'
              }
            },
            {
              name: 'historyTitle',
              type: 'text',
              label: 'Judul Sejarah',
              admin: {
                placeholder: 'Contoh: Sejarah Singkat Perusahaan'
              }
            },
            {
              name: 'historyBody',
              type: 'textarea',
              label: 'Uraian Sejarah',
              admin: {
                description: 'Cerita atau perjalanan pendirian dan pertumbuhan perusahaan.'
              }
            },
            {
              name: 'valuesTitle',
              type: 'text',
              label: 'Judul Nilai Perusahaan',
              admin: {
                placeholder: 'Contoh: Nilai Inti Kami'
              },
              defaultValue: 'Nilai Perusahaan'
            },
            {
              name: 'values',
              type: 'array',
              label: 'Nilai-nilai Perusahaan',
              admin: {
                description: 'Nilai-nilai budaya kerja perusahaan.'
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Judul Nilai',
                  required: true
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Deskripsi Nilai',
                  required: true
                }
              ]
            }
          ]
        },
        {
          name: 'seo',
          label: 'SEO',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Judul SEO default',
              admin: {
                placeholder: 'Contoh: PT Kartika Bhaita ?" Perusahaan Konstruksi Terpercaya'
              },
              maxLength: 60,
              required: true
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Deskripsi SEO default',
              admin: {
                placeholder:
                  'Contoh: PT Kartika Bhaita adalah perusahaan konstruksi berpengalaman yang melayani pembangunan gedung dan infrastruktur.'
              },
              maxLength: 160,
              required: true
            },
            {
              name: 'image',
              type: 'upload',
              label: 'Gambar OpenGraph default',
              admin: {
                description:
                  'Gambar yang tampil saat link website dibagikan di WhatsApp, Facebook, LinkedIn, dll. Disarankan resolusi 1200-630 piksel.'
              },
              relationTo: 'media'
            }
          ]
        }
      ]
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Pengaturan Situs',
  versions: globalPublishingVersions
}
