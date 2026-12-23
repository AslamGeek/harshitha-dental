export type BranchId = 'proddatur' | 'yerraguntla';

export interface PhoneNumber {
  display: string;
  e164: string;
  label?: string;
}

export interface WorkingHoursSession {
  label: string;
  start: string;
  end: string;
}

export interface WorkingHoursGroup {
  days: string;
  sessions: WorkingHoursSession[];
}

export interface BranchLocation {
  id: BranchId;
  name: string;
  shortName: string;
  region: string;
  route: string;
  addressLines: string[] | null;
  fullAddress: string | null;
  postalCode: string | null;
  landmark: string | null;
  addressPending: boolean;
  addressPendingNote: string | null;
  phones: PhoneNumber[];
  directionsUrl: string | null;
  mapEmbedNote: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
}

export interface DoctorProfileData {
  id: string;
  name: string;
  initials: string;
  designation: string;
  speciality: string;
  qualification: string | null;
  shortBio: string;
  focusAreas: string[];
  treatmentSlugs: string[];
  /** Path to optimized portrait or null for monogram fallback. */
  photoUrl: string | null;
  photoSrcSet?: string;
  photoAlt: string;
}

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentItem {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  category: 'Restorative' | 'Preventive' | 'Cosmetic' | 'Orthodontics' | 'Surgical & Gum Care';
  featured: boolean;
  summary: string;
  overview: string;
  addresses: string[];
  whoMayNeed: string[];
  processSteps: Array<{
    title: string;
    detail: string;
  }>;
  specialistIds: string[];
  faqs: TreatmentFaq[];
  /** Path to representative editorial image or null for clean typographic presentation. */
  imageUrl: string | null;
  imageSrcSet?: string;
  imageAlt: string;
  imageCaption: string | null;
  svgMotif: 'fillings' | 'whitening' | 'extractions' | 'cleaning' | null;
  seoTitle: string;
  seoDescription: string;
}

export interface ClinicConfig {
  brand: {
    name: string;
    fullLegalName: string;
    domain: string;
    tagline: string;
    shortDescription: string;
    logoUrl: string | null;
    logoAlt: string;
    heroImageUrl: string;
    heroImageSrcSet: string;
    heroImageAlt: string;
    heroImageNotice: string;
  };
  workingHours: {
    summaryLines: string[];
    groups: WorkingHoursGroup[];
    note: string;
  };
  rating: {
    score: number;
    reviewCount: number;
    platform: string;
    verifiedForPublication: boolean;
    googleProfileUrl: string | null;
    verificationNote: string;
  };
  whatsapp: {
    /**
     * Toggle to true and set a verified E.164 digits-only number (no '+' or spaces)
     * once the clinic confirms which branch support line has WhatsApp enabled.
     */
    enabled: boolean;
    branchNumbers: Record<BranchId, string | null>;
    pendingNote: string;
  };
  social: {
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
  };
  locations: BranchLocation[];
  doctors: DoctorProfileData[];
  treatments: TreatmentItem[];
  reasonsToChoose: Array<{
    index: string;
    title: string;
    description: string;
  }>;
}

export const CLINIC_CONFIG: ClinicConfig = {
  brand: {
    name: 'Harshitha Dental',
    fullLegalName: 'Harshitha Dental Clinic',
    domain: 'https://harshithadental.com',
    tagline: 'Multispeciality Dental Care',
    shortDescription:
      'Multispeciality dental care across Proddatur and Yerraguntla, bringing together four focused clinicians for restorative, orthodontic, cosmetic, gum, and preventive treatments.',
    logoUrl: '/assets/aistudio/website-logo_b28965b1.webp',
    logoAlt: 'Harshitha Dental Clinic – Oral Health for All',
    heroImageUrl: '/assets/optimized/hero-960.webp',
    heroImageSrcSet:
      '/assets/optimized/hero-640.webp 640w, /assets/optimized/hero-960.webp 960w, /assets/optimized/hero-1200.webp 1200w',
    heroImageAlt:
      'Calm sunlit modern dental consultation suite with warm off-white plaster walls, deep teal seating, and minimalist treatment unit (representative imagery)',
    heroImageNotice:
      'Representative interior photography shown during website redesign preview; replace with verified clinic photographs prior to launch.',
  },
  workingHours: {
    summaryLines: [
      'Mon – Sat: 09:30 AM – 02:00 PM · 05:30 PM – 09:00 PM',
      'Sunday: 09:30 AM – 02:00 PM',
    ],
    groups: [
      {
        days: 'Monday to Saturday',
        sessions: [
          { label: 'Morning', start: '09:30 AM', end: '02:00 PM' },
          { label: 'Evening', start: '05:30 PM', end: '09:00 PM' },
        ],
      },
      {
        days: 'Sunday',
        sessions: [{ label: 'Morning', start: '09:30 AM', end: '02:00 PM' }],
      },
    ],
    note: 'Please call the branch ahead for urgent visits or to confirm specialist availability on your preferred date.',
  },
  rating: {
    score: 4.3,
    reviewCount: 122,
    platform: 'Google',
    verifiedForPublication: false,
    googleProfileUrl: null,
    verificationNote:
      'Supplied figures (4.3/5 across 122 reviews) are pending live verification against the current Google Business Profile before publication. Individual patient reviews will appear here once verified excerpts are provided.',
  },
  whatsapp: {
    enabled: true,
    branchNumbers: {
      proddatur: '919849412200',
      yerraguntla: '919652717597',
    },
    pendingNote:
      'WhatsApp enquiry links are disabled until the clinic confirms which support numbers are WhatsApp-enabled. Please call our branch desk directly or submit the appointment enquiry form.',
  },
  social: {
    instagram: null,
    facebook: null,
    youtube: null,
  },
  locations: [
    {
      id: 'proddatur',
      name: 'Proddatur Branch',
      shortName: 'Proddatur',
      region: 'Andhra Pradesh',
      route: '/locations/proddatur',
      addressLines: [
        '3/14-12, Holmes Pet Rd, near 4 Roads',
        'Beside Swarna Hospital, Ward 20, Holmus Pet',
        'Proddatur, Andhra Pradesh 516360',
      ],
      fullAddress:
        '3/14-12, Holmes Pet Rd, near 4 Roads, beside Swarna Hospital, Ward 20, Holmus Pet, Proddatur, Andhra Pradesh 516360',
      postalCode: '516360',
      landmark: 'Near 4 Roads, beside Swarna Hospital',
      addressPending: false,
      addressPendingNote: null,
      phones: [
        { display: '+91 98494 12200', e164: '+919849412200', label: 'Primary Desk' },
        { display: '+91 85642 53636', e164: '+918564253636', label: 'Support Line' },
        { display: '+91 96527 17597', e164: '+919652717597', label: 'Branch Line' },
      ],
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=3%2F14-12%2C+Holmes+Pet+Rd%2C+beside+Swarna+Hospital%2C+Proddatur%2C+Andhra+Pradesh+516360',
      mapEmbedNote:
        'Located near 4 Roads on Holmes Pet Road beside Swarna Hospital in Ward 20.',
      seoTitle: 'Harshitha Dental Clinic – Proddatur Branch Address & Hours',
      seoDescription:
        'Visit Harshitha Dental Clinic at Holmes Pet Rd, beside Swarna Hospital, Proddatur 516360. Call +91 98494 12200 for appointments and timings.',
      summary:
        'Our primary branch on Holmes Pet Road, Proddatur, serving families and patients seeking routine, restorative, cosmetic, implant, gum, and orthodontic consultations.',
    },
    {
      id: 'yerraguntla',
      name: 'Yerraguntla Branch',
      shortName: 'Yerraguntla',
      region: 'Andhra Pradesh',
      route: '/locations/yerraguntla',
      addressLines: [
        '3/10, Beside Dastagiri Hospital',
        'Yerraguntla, Valasa Palle',
        'Andhra Pradesh 516309',
      ],
      fullAddress:
        '3/10, Beside Dastagiri Hospital, Yerraguntla, Valasa Palle, Andhra Pradesh 516309',
      postalCode: '516309',
      landmark: 'Beside Dastagiri Hospital, Valasa Palle',
      addressPending: false,
      addressPendingNote: null,
      phones: [
        { display: '+91 96527 17597', e164: '+919652717597', label: 'Support Line' },
        { display: '+91 97034 73636', e164: '+919703473636', label: 'Branch Desk' },
      ],
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=3%2F10%2C+Beside+Dastagiri+Hospital%2C+Yerraguntla%2C+Valasa+Palle%2C+Andhra+Pradesh+516309',
      mapEmbedNote:
        'Located beside Dastagiri Hospital in Valasa Palle, Yerraguntla.',
      seoTitle: 'Harshitha Dental Clinic – Yerraguntla Branch Address & Hours',
      seoDescription:
        'Visit Harshitha Dental Clinic at 3/10, beside Dastagiri Hospital, Yerraguntla, Valasa Palle, Andhra Pradesh 516309. Call +91 96527 17597 for appointments.',
      summary:
        'Our Yerraguntla clinic location beside Dastagiri Hospital providing accessible consultation and appointment support for patients in and around Yerraguntla.',
    },
  ],
  doctors: [
    {
      id: 'dr-kiran-kumar-reddy',
      name: 'Dr. N. Kiran Kumar Reddy',
      initials: 'KR',
      designation: 'Chief Dental Surgeon',
      speciality: 'General, Restorative & Surgical Dentistry',
      qualification: null,
      shortBio:
        'Leads overall clinical consultations and treatment planning across routine diagnostics, restorative procedures, root canal care, and gentle tooth extractions.',
      focusAreas: [
        'Comprehensive Oral Evaluation',
        'Root Canal Treatment',
        'Dental Fillings & Restorations',
        'Tooth Extractions',
      ],
      treatmentSlugs: [
        'root-canal-treatment',
        'dental-fillings',
        'tooth-extractions',
        'teeth-cleaning',
      ],
      photoUrl: '/assets/optimized/dr-kiran-kumar-reddy-560.webp',
      photoSrcSet:
        '/assets/optimized/dr-kiran-kumar-reddy-560.webp 560w, /assets/aistudio/Dr-N._Kiran_Kumar_Reddy_09436fe0.webp 1086w',
      photoAlt: 'Dr. N. Kiran Kumar Reddy, Chief Dental Surgeon at Harshitha Dental Clinic',
    },
    {
      id: 'dr-c-nikhila',
      name: 'Dr. C. Nikhila',
      initials: 'CN',
      designation: 'Cosmetic Dental Surgeon',
      speciality: 'Cosmetic & Aesthetic Dentistry',
      qualification: null,
      shortBio:
        'Focuses on natural-looking smile enhancements, conservative enamel care, tooth-coloured restorations, and professional whitening tailored to each patient.',
      focusAreas: [
        'Smile Aesthetic Consultations',
        'Teeth Whitening',
        'Tooth-Coloured Restorations',
        'Conservative Cosmetic Planning',
      ],
      treatmentSlugs: ['cosmetic-dentistry', 'teeth-whitening', 'dental-fillings'],
      photoUrl: '/assets/optimized/dr-c-nikhila-560.webp',
      photoSrcSet:
        '/assets/optimized/dr-c-nikhila-560.webp 560w, /assets/aistudio/Dr-C.Nikhila_418145f2.webp 1086w',
      photoAlt: 'Dr. C. Nikhila, Cosmetic Dental Surgeon at Harshitha Dental Clinic',
    },
    {
      id: 'dr-s-benazeer-begum',
      name: 'Dr. S. Benazeer Begum',
      initials: 'BB',
      designation: 'Periodontist and Implantologist',
      speciality: 'Gum Care & Dental Implants',
      qualification: null,
      shortBio:
        'Provides focused evaluation and care for gum health, periodontal conditions, preventive plaque management, and dental implant tooth replacement.',
      focusAreas: [
        'Dental Implant Planning',
        'Gum Disease Management',
        'Scaling & Periodontal Maintenance',
        'Soft-Tissue Care',
      ],
      treatmentSlugs: ['dental-implants', 'gum-treatment', 'teeth-cleaning'],
      photoUrl: '/assets/optimized/dr-s-benazeer-begum-560.webp',
      photoSrcSet:
        '/assets/optimized/dr-s-benazeer-begum-560.webp 560w, /assets/aistudio/Dr-S.Benazeer-Begum_3387ac8b.webp 1086w',
      photoAlt: 'Dr. S. Benazeer Begum, Periodontist and Implantologist at Harshitha Dental Clinic',
    },
    {
      id: 'dr-tejashwani',
      name: 'Dr. Tejashwani',
      initials: 'DT',
      designation: 'M.D.S. Orthodontist',
      speciality: 'Braces & Bite Alignment',
      qualification: 'M.D.S.',
      shortBio:
        'Specialises in assessing tooth alignment and bite harmony, guiding children, teens, and adults through orthodontic braces and alignment planning.',
      focusAreas: [
        'Orthodontic Assessment',
        'Braces Treatment',
        'Crowding & Spacing Correction',
        'Bite Alignment Guidance',
      ],
      treatmentSlugs: ['braces-and-orthodontics'],
      photoUrl: '/assets/optimized/dr-tejashwani-560.webp',
      photoSrcSet:
        '/assets/optimized/dr-tejashwani-560.webp 560w, /assets/aistudio/Dr.-Tejashwani_1d23380e.webp 1086w',
      photoAlt: 'Dr. Tejashwani, M.D.S. Orthodontist at Harshitha Dental Clinic',
    },
  ],
  treatments: [
    {
      slug: 'dental-implants',
      index: '01',
      name: 'Dental Implants',
      shortName: 'Dental Implants',
      category: 'Surgical & Gum Care',
      featured: true,
      summary:
        'Structured tooth replacement options designed to restore everyday chewing function and fill gaps left by missing teeth.',
      overview:
        'Dental implants serve as replacement tooth roots that support a custom-made crown, bridge, or denture. Before recommending implants, our specialist evaluates bone support, gum health, and overall oral condition so the treatment plan fits your specific needs.',
      addresses: [
        'Single missing teeth that affect chewing or speech',
        'Multiple missing teeth requiring stable restorative support',
        'Loose removable dentures where added stability may be beneficial',
        'Gradual shifting of neighbouring teeth into an empty space',
      ],
      whoMayNeed: [
        'Adults with one or more missing teeth and healthy gum tissue',
        'Patients looking for a fixed alternative to removable partial dentures',
        'Individuals evaluated to have adequate jawbone support or who discuss preparatory care with the specialist',
      ],
      processSteps: [
        {
          title: 'Clinical Evaluation & Planning',
          detail:
            'Your periodontist and implantologist reviews your medical history, examines gum and bone health, and discusses suitability and expected timelines.',
        },
        {
          title: 'Implant Placement Visit',
          detail:
            'Under appropriate local anaesthesia, the titanium fixture is placed carefully into the planned position within the jawbone.',
        },
        {
          title: 'Healing & Integration',
          detail:
            'A healing period allows the surrounding bone to integrate comfortably around the implant. Follow-up checks monitor progress.',
        },
        {
          title: 'Crown Restoration',
          detail:
            'Once healing is verified, a custom tooth-coloured restoration is fitted to match your surrounding teeth and bite.',
        },
      ],
      specialistIds: ['dr-s-benazeer-begum'],
      faqs: [
        {
          question: 'How long does dental implant treatment usually take?',
          answer:
            'Timelines vary depending on individual healing, bone condition, and whether preparatory gum care is needed. Your clinician will outline the expected schedule after examination.',
        },
        {
          question: 'Is the placement procedure uncomfortable?',
          answer:
            'Local anaesthesia is used during placement to keep the area numb. Mild soreness afterward is common and is typically managed with post-visit guidance from your dentist.',
        },
        {
          question: 'Are implants suitable for everyone?',
          answer:
            'Not every case is identical. Factors such as uncontrolled medical conditions, smoking habits, and gum health are evaluated during your consultation before deciding on the best replacement option.',
        },
      ],
      imageUrl: '/assets/optimized/dental-implants-640.webp',
      imageSrcSet:
        '/assets/optimized/dental-implants-640.webp 640w, /assets/optimized/dental-implants-960.webp 960w',
      imageAlt: 'Titanium dental implant fixture and ceramic crown displayed on warm travertine stone',
      imageCaption: 'Representative prosthetic imagery',
      svgMotif: null,
      seoTitle: 'Dental Implants – Harshitha Dental Clinic Proddatur',
      seoDescription:
        'Explore dental implant consultations and tooth replacement care with our Periodontist and Implantologist at Harshitha Dental Clinic.',
    },
    {
      slug: 'root-canal-treatment',
      index: '02',
      name: 'Root Canal Treatment',
      shortName: 'Root Canal',
      category: 'Restorative',
      featured: true,
      summary:
        'Focused endodontic care aimed at relieving inner-tooth discomfort and preserving your natural tooth structure wherever possible.',
      overview:
        'When deep decay, cracks, or trauma affect the inner pulp of a tooth, root canal treatment removes the inflamed or infected tissue, cleans the inner canals, and seals the tooth to help prevent further spread of infection.',
      addresses: [
        'Persistent toothache or sensitivity to hot and cold drinks',
        'Deep cavities reaching the inner nerve chamber of a tooth',
        'Tenderness when biting down or localised gum swelling near a tooth',
        'Cracked or injured teeth showing signs of pulp inflammation',
      ],
      whoMayNeed: [
        'Patients experiencing lingering tooth pain diagnosed as pulp involvement',
        'Individuals hoping to retain a damaged natural tooth rather than extracting it',
        'Cases where a routine dental examination identifies hidden infection near the root',
      ],
      processSteps: [
        {
          title: 'Examination & Diagnosis',
          detail:
            'Your dentist examines the symptomatic tooth and uses diagnostic imaging to assess root canal anatomy and extent of infection.',
        },
        {
          title: 'Cleaning the Inner Canals',
          detail:
            'After numbing the area, damaged tissue is gently removed and the canals are shaped and thoroughly disinfected.',
        },
        {
          title: 'Sealing the Tooth',
          detail:
            'The cleaned canals are filled with a biocompatible sealing material and closed with a protective filling.',
        },
        {
          title: 'Protective Restoration',
          detail:
            'Depending on remaining tooth strength, a dental crown may be advised to protect the treated tooth during everyday chewing.',
        },
      ],
      specialistIds: ['dr-kiran-kumar-reddy'],
      faqs: [
        {
          question: 'Can a root canal usually be completed in one visit?',
          answer:
            'Some uncomplicated cases may finish quickly, while teeth with curved canals or active infection often benefit from two or more appointments to ensure thorough disinfection.',
        },
        {
          question: 'Will I need a crown after the procedure?',
          answer:
            'Back teeth that absorb heavy chewing forces often benefit from a protective crown afterward. Your dentist will advise based on how much natural tooth remains.',
        },
        {
          question: 'What happens if an infected tooth is left untreated?',
          answer:
            'Untreated infection can progress deeper into surrounding tissues and bone, potentially increasing discomfort or limiting options to save the tooth.',
        },
      ],
      imageUrl: '/assets/optimized/root-canal-treatment-640.webp',
      imageSrcSet:
        '/assets/optimized/root-canal-treatment-640.webp 640w, /assets/optimized/root-canal-treatment-960.webp 960w',
      imageAlt: 'Sterilized stainless steel precision dental diagnostic instruments on a matte ceramic tray',
      imageCaption: 'Representative clinical instrument imagery',
      svgMotif: null,
      seoTitle: 'Root Canal Treatment – Harshitha Dental Clinic',
      seoDescription:
        'Learn how root canal treatment addresses tooth pain and infection to preserve natural teeth at Harshitha Dental Clinic, Proddatur.',
    },
    {
      slug: 'cosmetic-dentistry',
      index: '03',
      name: 'Cosmetic Dentistry',
      shortName: 'Cosmetic Dentistry',
      category: 'Cosmetic',
      featured: true,
      summary:
        'Thoughtful aesthetic improvements designed around natural tooth proportions, balanced shades, and conservative care.',
      overview:
        'Cosmetic dental care focuses on enhancing the visual harmony of your smile while respecting underlying tooth health. Plans are discussed step by step so every aesthetic choice looks balanced and suits your facial features.',
      addresses: [
        'Uneven tooth edges, minor chips, or worn enamel surfaces',
        'Visible staining or colour mismatches between existing fillings and teeth',
        'Small gaps between front teeth where conservative reshaping is suitable',
        'Patients wishing to plan coordinated shade and contour improvements',
      ],
      whoMayNeed: [
        'Individuals seeking subtle refinements rather than dramatic artificial changes',
        'Patients preparing for life events who want professional aesthetic guidance',
        'Anyone wishing to understand conservative options alongside oral health priorities',
      ],
      processSteps: [
        {
          title: 'Smile Consultation',
          detail:
            'Discuss what bothers you most about your smile while your cosmetic dentist reviews enamel, gum framing, and bite balance.',
        },
        {
          title: 'Option Comparison',
          detail:
            'Explore suitable options—such as bonding, whitening, tooth-coloured restorations, or alignment—along with maintenance expectations.',
        },
        {
          title: 'Staged Treatment',
          detail:
            'Procedures are scheduled at a comfortable pace with careful shade matching and attention to natural surface texture.',
        },
        {
          title: 'Care & Maintenance Review',
          detail:
            'Receive practical brushing, dietary, and periodic check-up advice to help preserve the appearance of your restorations.',
        },
      ],
      specialistIds: ['dr-c-nikhila'],
      faqs: [
        {
          question: 'Will cosmetic dental work look overly bright or unnatural?',
          answer:
            'Shade matching focuses on blending harmoniously with your surrounding teeth and complexion, avoiding an artificial opaque appearance.',
        },
        {
          question: 'Do I need healthy gums before cosmetic treatments?',
          answer:
            'Yes. Addressing any underlying gum inflammation, decay, or plaque buildup first ensures safer and longer-lasting aesthetic care.',
        },
        {
          question: 'Can multiple cosmetic concerns be planned together?',
          answer:
            'Yes, your consultation outlines the safest sequence—for example, aligning or whitening teeth before finalizing shade-matched restorations.',
        },
      ],
      imageUrl: '/assets/optimized/cosmetic-dentistry-640.webp',
      imageSrcSet:
        '/assets/optimized/cosmetic-dentistry-640.webp 640w, /assets/optimized/cosmetic-dentistry-960.webp 960w',
      imageAlt: 'Porcelain dental shade guide tabs arranged smoothly on warm woven linen cloth',
      imageCaption: 'Representative shade-matching imagery',
      svgMotif: null,
      seoTitle: 'Cosmetic Dentistry – Harshitha Dental Clinic',
      seoDescription:
        'Explore personalised cosmetic dental consultations and natural smile enhancements with Dr. C. Nikhila at Harshitha Dental Clinic.',
    },
    {
      slug: 'braces-and-orthodontics',
      index: '04',
      name: 'Braces and Orthodontics',
      shortName: 'Orthodontics',
      category: 'Orthodontics',
      featured: true,
      summary:
        'Structured alignment treatment for crowded, spaced, or uneven teeth guided by our M.D.S. Orthodontist.',
      overview:
        'Orthodontic care gradually moves teeth into healthier, better-aligned positions to improve bite comfort, ease of cleaning, and balanced appearance. Assessments cover teenagers and adults alike.',
      addresses: [
        'Crowded or overlapping teeth that are difficult to brush thoroughly',
        'Noticeable spacing or gaps across upper or lower teeth',
        'Overbite, underbite, crossbite, or uneven chewing contact',
        'Mild to moderate shifting of teeth over time',
      ],
      whoMayNeed: [
        'Children and teenagers undergoing dental growth assessments',
        'Adults looking to address long-standing alignment or bite concerns',
        'Patients advised to align teeth ahead of restorative dental work',
      ],
      processSteps: [
        {
          title: 'Orthodontic Assessment',
          detail:
            'Dr. Tejashwani examines jaw relation, bite contact, and tooth alignment, taking necessary records to build a clear plan.',
        },
        {
          title: 'Appliance Selection',
          detail:
            'Discuss suitable braces options, expected appointment frequency, hygiene care, and estimated active treatment duration.',
        },
        {
          title: 'Periodic Adjustments',
          detail:
            'Regular follow-up visits allow controlled, gradual tooth movement and ongoing checks of gum cleanliness.',
        },
        {
          title: 'Retention Phase',
          detail:
            'Once alignment goals are met, retainers help hold teeth steady in their improved positions over the long term.',
        },
      ],
      specialistIds: ['dr-tejashwani'],
      faqs: [
        {
          question: 'Am I too old for braces or orthodontic treatment?',
          answer:
            'Healthy teeth can be moved at many ages. Adult patients regularly undergo orthodontic evaluation once gum and bone health are confirmed.',
        },
        {
          question: 'How often will I need to visit during treatment?',
          answer:
            'Adjustment intervals depend on the appliance used, commonly every few weeks. Your orthodontist will share a clear visit rhythm upfront.',
        },
        {
          question: 'Why are retainers important after braces come off?',
          answer:
            'Teeth naturally tend to drift back without retention support. Consistent retainer wear helps maintain your achieved alignment.',
        },
      ],
      imageUrl: '/assets/optimized/braces-and-orthodontics-640.webp',
      imageSrcSet:
        '/assets/optimized/braces-and-orthodontics-640.webp 640w, /assets/optimized/braces-and-orthodontics-960.webp 960w',
      imageAlt: 'Clear orthodontic aligner tray next to a matte ceramic case on sandstone surface',
      imageCaption: 'Representative orthodontic appliance imagery',
      svgMotif: null,
      seoTitle: 'Braces and Orthodontics – Harshitha Dental Clinic',
      seoDescription:
        'Consult with Dr. Tejashwani, M.D.S. Orthodontist, for braces and bite alignment care at Harshitha Dental Clinic.',
    },
    {
      slug: 'gum-treatment',
      index: '05',
      name: 'Gum Treatment',
      shortName: 'Gum Treatment',
      category: 'Surgical & Gum Care',
      featured: true,
      summary:
        'Periodontal care focused on calming bleeding gums, controlling inflammation, and protecting tooth-supporting bone.',
      overview:
        'Healthy gums form the foundation of lasting oral health. Periodontal treatment identifies and manages gum inflammation, tartar below the gumline, and deeper pockets before they affect tooth stability.',
      addresses: [
        'Gums that bleed during routine brushing or flossing',
        'Swollen, tender, or persistently red gum margins',
        'Gum recession exposing sensitive tooth root surfaces',
        'Persistent bad breath associated with plaque and sub-gingival buildup',
      ],
      whoMayNeed: [
        'Patients noticing early signs of gingivitis such as mild bleeding',
        'Individuals advised to manage deeper periodontal pockets or tartar',
        'Patients preparing gums prior to implants, crowns, or cosmetic work',
      ],
      processSteps: [
        {
          title: 'Periodontal Assessment',
          detail:
            'Your periodontist checks gum health, pocket depths, plaque retention areas, and any mobility or recession.',
        },
        {
          title: 'Deep Cleaning Care',
          detail:
            'Gentle removal of hardened deposits both above and below the gumline reduces irritation and bacterial load.',
        },
        {
          title: 'Home-Care Guidance',
          detail:
            'Receive practical brushing, interdental cleaning, and rinse recommendations tailored to the spaces between your teeth.',
        },
        {
          title: 'Ongoing Review',
          detail:
            'Scheduled re-evaluation confirms how gums are responding and determines whether further periodontal care is helpful.',
        },
      ],
      specialistIds: ['dr-s-benazeer-begum'],
      faqs: [
        {
          question: 'Why do gums bleed when brushing?',
          answer:
            'Bleeding gums are frequently a sign of plaque-related inflammation. Early evaluation helps address the cause before deeper tissue is affected.',
        },
        {
          question: 'Is gum disease always painful?',
          answer:
            'No. Many periodontal concerns progress quietly without sharp pain, which is why routine dental and gum examinations matter.',
        },
        {
          question: 'Can gum care help before getting dental implants?',
          answer:
            'Yes. Stabilising gum inflammation creates a healthier environment for restorative procedures and implants.',
        },
      ],
      imageUrl: '/assets/optimized/gum-treatment-640.webp',
      imageSrcSet:
        '/assets/optimized/gum-treatment-640.webp 640w, /assets/optimized/gum-treatment-960.webp 960w',
      imageAlt: 'Ceramic rinse cup, fresh sage leaves, and minimalist oral hygiene tools on warm limestone',
      imageCaption: 'Representative preventive & gum care imagery',
      svgMotif: null,
      seoTitle: 'Gum Treatment & Periodontal Care – Harshitha Dental Clinic',
      seoDescription:
        'Manage bleeding gums, gum inflammation, and periodontal health with Dr. S. Benazeer Begum at Harshitha Dental Clinic.',
    },
    {
      slug: 'teeth-cleaning',
      index: '06',
      name: 'Teeth Cleaning',
      shortName: 'Teeth Cleaning',
      category: 'Preventive',
      featured: true,
      summary:
        'Professional scaling and polishing to lift hardened tartar, reduce surface staining, and support everyday gum hygiene.',
      overview:
        'Even with consistent brushing at home, plaque can harden into tartar in hard-to-reach corners. Professional cleaning clears these deposits gently and gives your dentist a clear opportunity to spot early concerns.',
      addresses: [
        'Hardened yellow or brownish tartar buildup along the gumline',
        'Everyday tea, coffee, or dietary surface staining',
        'Mild gum irritation caused by retained plaque deposits',
        'Routine preventive check-ups to support long-term oral health',
      ],
      whoMayNeed: [
        'Adults and teenagers due for a routine dental hygiene appointment',
        'Patients noticing roughness along the backs of lower front teeth',
        'Individuals preparing for braces, whitening, or restorative care',
      ],
      processSteps: [
        {
          title: 'Initial Oral Check',
          detail:
            'Your clinician inspects tooth surfaces, gums, and areas where deposits commonly accumulate.',
        },
        {
          title: 'Gentle Scaling',
          detail:
            'Ultrasonic and hand instruments carefully lift plaque and calculus without harming healthy tooth enamel.',
        },
        {
          title: 'Polishing',
          detail:
            'A smooth polish helps lift minor surface stains and leaves tooth surfaces cleaner and easier to brush.',
        },
        {
          title: 'Preventive Advice',
          detail:
            'Your dentist notes any early cavities or sensitive areas and recommends a sensible follow-up interval.',
        },
      ],
      specialistIds: ['dr-s-benazeer-begum', 'dr-kiran-kumar-reddy'],
      faqs: [
        {
          question: 'Does professional scaling loosen teeth or damage enamel?',
          answer:
            'No. Scaling removes hardened deposits resting on the tooth surface. Removing heavy tartar can temporarily expose surfaces that were previously covered, creating a cleaner feeling.',
        },
        {
          question: 'How often should I schedule a teeth cleaning?',
          answer:
            'Many patients benefit from an annual or twice-yearly review, though exact intervals depend on gum health and individual plaque buildup tendencies.',
        },
        {
          question: 'Will teeth cleaning make my teeth dramatically whiter?',
          answer:
            'Cleaning removes external deposits and minor surface stains. If you wish to brighten intrinsic tooth shade further, ask about professional whitening options.',
        },
      ],
      imageUrl: '/assets/optimized/teeth-cleaning-640.webp',
      imageSrcSet:
        '/assets/optimized/teeth-cleaning-640.webp 640w, /assets/optimized/teeth-cleaning-960.webp 960w',
      imageAlt: 'Ultrasonic dental scaler tip, prophylaxis brush, and ceramic rinse dish on pale limestone',
      imageCaption: 'Representative preventive care imagery',
      svgMotif: null,
      seoTitle: 'Teeth Cleaning & Scaling – Harshitha Dental Clinic',
      seoDescription:
        'Routine professional teeth cleaning and scaling to remove plaque and support gum health at Harshitha Dental Clinic.',
    },
    {
      slug: 'dental-fillings',
      index: '07',
      name: 'Dental Fillings',
      shortName: 'Dental Fillings',
      category: 'Restorative',
      featured: false,
      summary:
        'Durable, shade-matched tooth restorations that repair cavities and protect natural tooth structure from further decay.',
      overview:
        'When tooth decay creates a cavity or small areas of enamel chip away, timely fillings restore normal shape and chewing strength while helping stop bacteria from reaching deeper layers of the tooth.',
      addresses: [
        'Visible dark spots, cavities, or food-trapping holes in teeth',
        'Sensitivity to sweet foods or cool drinks from early decay',
        'Chipped enamel corners or worn biting surfaces',
        'Older fillings showing wear, gaps, or leakage at the margins',
      ],
      whoMayNeed: [
        'Patients with early-to-moderate cavities found during an exam',
        'Individuals experiencing minor tooth chipping without nerve involvement',
        'Patients replacing worn or broken existing fillings',
      ],
      processSteps: [
        {
          title: 'Decay Assessment',
          detail:
            'Your dentist examines the affected tooth and confirms whether a conservative filling is appropriate.',
        },
        {
          title: 'Gentle Cleaning & Preparation',
          detail:
            'Soft decayed tissue is removed carefully while preserving as much healthy tooth structure as possible.',
        },
        {
          title: 'Layered Restoration',
          detail:
            'Tooth-coloured filling material is matched to your enamel shade, placed in layers, and cured securely.',
        },
        {
          title: 'Bite Check & Polish',
          detail:
            'The surface is smoothed and adjusted so your teeth meet comfortably when chewing.',
        },
      ],
      specialistIds: ['dr-kiran-kumar-reddy', 'dr-c-nikhila'],
      faqs: [
        {
          question: 'Will my filling blend in with my natural tooth?',
          answer:
            'Modern tooth-coloured composite materials are selected to closely match your natural enamel shade for a seamless appearance.',
        },
        {
          question: 'How soon can I eat after a tooth-coloured filling?',
          answer:
            'Composite fillings harden before you leave the chair. If local anaesthesia was used, wait until numbness wears off completely before chewing to avoid biting your cheek.',
        },
      ],
      imageUrl: '/assets/optimized/dental-fillings-640.webp',
      imageSrcSet:
        '/assets/optimized/dental-fillings-640.webp 640w, /assets/optimized/dental-fillings-960.webp 960w',
      imageAlt: 'Tooth-coloured composite dental resin syringes, sculpting instruments, and ceramic crown on travertine',
      imageCaption: 'Representative restorative care imagery',
      svgMotif: null,
      seoTitle: 'Dental Fillings – Harshitha Dental Clinic',
      seoDescription:
        'Natural-looking tooth-coloured dental fillings to repair decay and restore chewing comfort at Harshitha Dental Clinic.',
    },
    {
      slug: 'teeth-whitening',
      index: '08',
      name: 'Teeth Whitening',
      shortName: 'Teeth Whitening',
      category: 'Cosmetic',
      featured: false,
      summary:
        'Supervised clinical brightening treatments tailored to manage sensitivity while lifting stubborn tooth discolouration.',
      overview:
        'Professional teeth whitening is performed only after evaluating your enamel and gum health. Unlike harsh over-the-counter abrasives, clinician-guided care helps lift deep-seated stains safely and evenly.',
      addresses: [
        'Gradual yellowing caused by age, coffee, tea, or dietary habits',
        'Uneven dullness noticed across visible front teeth',
        'Patients seeking guided brightening prior to shade-matched restorations',
      ],
      whoMayNeed: [
        'Adults with healthy teeth and gums looking to brighten overall shade',
        'Patients who prefer clinician oversight rather than unguided home kits',
      ],
      processSteps: [
        {
          title: 'Pre-Whitening Check',
          detail:
            'Cavities, exposed roots, or gum irritation are identified first so whitening remains comfortable and appropriate.',
        },
        {
          title: 'Shade Baseline',
          detail:
            'Your starting shade is recorded and discussed realistically based on the type of staining present.',
        },
        {
          title: 'Supervised Application',
          detail:
            'Gums are carefully shielded while brightening gel is applied in controlled clinical intervals.',
        },
        {
          title: 'Aftercare Guidance',
          detail:
            'Practical dietary tips help protect freshly brightened enamel from immediate re-staining.',
        },
      ],
      specialistIds: ['dr-c-nikhila'],
      faqs: [
        {
          question: 'Do crowns or fillings change colour with whitening?',
          answer:
            'No. Whitening acts on natural enamel only. Existing visible fillings or crowns are reviewed during consultation before starting.',
        },
        {
          question: 'Can whitening cause temporary sensitivity?',
          answer:
            'Brief sensitivity to cold can occur for some patients and generally settles shortly after treatment. Your clinician adjusts timing and aftercare accordingly.',
        },
      ],
      imageUrl: '/assets/optimized/teeth-whitening-640.webp',
      imageSrcSet:
        '/assets/optimized/teeth-whitening-640.webp 640w, /assets/optimized/teeth-whitening-960.webp 960w',
      imageAlt: 'Pearlescent dental shade samples beside frosted whitening applicator on alabaster marble',
      imageCaption: 'Representative teeth whitening imagery',
      svgMotif: null,
      seoTitle: 'Teeth Whitening – Harshitha Dental Clinic',
      seoDescription:
        'Safe, dentist-guided teeth whitening consultations at Harshitha Dental Clinic, Proddatur.',
    },
    {
      slug: 'tooth-extractions',
      index: '09',
      name: 'Tooth Extractions',
      shortName: 'Tooth Extractions',
      category: 'Surgical & Gum Care',
      featured: false,
      summary:
        'Comfort-focused, carefully planned removal of severely damaged, non-restorable, or problematic wisdom teeth.',
      overview:
        'Whenever a natural tooth can be safely saved, our clinicians explore restorative options first. When removal is the healthiest path forward, extractions are performed gently with clear aftercare instructions.',
      addresses: [
        'Teeth severely broken down by decay beyond reliable repair',
        'Problematic or impacted wisdom teeth causing recurring discomfort',
        'Severely mobile teeth affected by advanced periodontal loss',
        'Selected teeth planned for removal as part of orthodontic alignment',
      ],
      whoMayNeed: [
        'Patients diagnosed with a non-restorable tooth after clinical evaluation',
        'Individuals experiencing wisdom tooth crowding, infection, or gum irritation',
      ],
      processSteps: [
        {
          title: 'Evaluation & Medical Review',
          detail:
            'Your dentist reviews health history, medications, and tooth root position to plan the safest approach.',
        },
        {
          title: 'Comfort & Numbing',
          detail:
            'Local anaesthesia thoroughly numbs the area before any extraction step begins.',
        },
        {
          title: 'Gentle Removal',
          detail:
            'The tooth is loosened and removed carefully with attention to protecting surrounding gum and bone.',
        },
        {
          title: 'Recovery Instructions',
          detail:
            'Written and verbal aftercare steps guide diet, hygiene, and follow-up expectations during healing.',
        },
      ],
      specialistIds: ['dr-kiran-kumar-reddy'],
      faqs: [
        {
          question: 'How long does the socket take to heal?',
          answer:
            'Initial gum closure typically progresses over the first week or two, with deeper bone remodelling continuing gradually afterward.',
        },
        {
          question: 'Should I replace an extracted tooth?',
          answer:
            'For wisdom teeth, replacement is not needed. For other missing teeth, your dentist can discuss implants, bridges, or partial dentures once healed.',
        },
      ],
      imageUrl: '/assets/optimized/tooth-extractions-640.webp',
      imageSrcSet:
        '/assets/optimized/tooth-extractions-640.webp 640w, /assets/optimized/tooth-extractions-960.webp 960w',
      imageAlt: 'Sterile brushed stainless steel oral surgery forceps and elevators on cream linen clinical tray',
      imageCaption: 'Representative clinical instrument imagery',
      svgMotif: null,
      seoTitle: 'Tooth Extractions – Harshitha Dental Clinic',
      seoDescription:
        'Comfort-focused tooth extraction and wisdom tooth consultations at Harshitha Dental Clinic, Proddatur.',
    },
  ],
  reasonsToChoose: [
    {
      index: '01',
      title: 'Four Focused Dental Specialists',
      description:
        'Rather than a single generalist handling every case, patients have access to Chief Dental Surgery, Cosmetic Dentistry, Periodontics & Implantology, and M.D.S. Orthodontics under one clinic team.',
    },
    {
      index: '02',
      title: 'Personalised, Plain-Language Care',
      description:
        'Every recommendation begins with a thorough examination and an honest discussion of options, expected steps, and maintenance—helping you make informed decisions without pressure.',
    },
    {
      index: '03',
      title: 'Comprehensive Treatment Options',
      description:
        'From routine cleaning and conservative fillings to root canals, gum care, dental implants, cosmetic refinements, and braces, coordinated care stays connected across specialties.',
    },
    {
      index: '04',
      title: 'Two Locations & Flexible Hours',
      description:
        'Serving Proddatur and Yerraguntla with morning and evening sessions Monday through Saturday, plus Sunday morning hours for working families and students.',
    },
  ],
};

export function getLocationById(id: BranchId): BranchLocation {
  return CLINIC_CONFIG.locations.find((loc) => loc.id === id) ?? CLINIC_CONFIG.locations[0];
}

export function getDoctorById(id: string): DoctorProfileData | undefined {
  return CLINIC_CONFIG.doctors.find((doc) => doc.id === id);
}

export function getTreatmentBySlug(slug: string): TreatmentItem | undefined {
  return CLINIC_CONFIG.treatments.find((item) => item.slug === slug);
}

export function getTreatmentsForDoctor(doctor: DoctorProfileData): TreatmentItem[] {
  return CLINIC_CONFIG.treatments.filter((item) =>
    doctor.treatmentSlugs.includes(item.slug)
  );
}

export function getSpecialistsForTreatment(treatment: TreatmentItem): DoctorProfileData[] {
  return CLINIC_CONFIG.doctors.filter((doc) =>
    treatment.specialistIds.includes(doc.id)
  );
}
