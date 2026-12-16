export interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  sizeBytes: number;
  sizeFormatted?: string;
  path: string;
  extension?: string;
  selected?: boolean;
  expanded?: boolean;
  children?: FileNode[];
}

export interface PresetProject {
  id: string;
  title: string;
  badge: string;
  totalSize: string;
  totalFiles: number;
  rootFolder: FileNode;
}

export function formatSize(bytes: number) {
  return bytes >= 2 ** 30
    ? (bytes / 2 ** 30).toFixed(2) + ' GiB'
    : (bytes / 2 ** 20).toFixed(1) + ' MiB';
}

// Derive folder totals and checked states from the selectable files in the demo.
function prepareFolder(node: FileNode): number {
  let files = 1;
  if (node.children) {
    files = node.children.reduce((sum, child) => sum + prepareFolder(child), 0);
    node.sizeBytes = node.children.reduce((sum, child) => sum + child.sizeBytes, 0);
    node.selected = node.children.every(child => child.selected);
  }
  node.sizeFormatted = formatSize(node.sizeBytes);
  return files;
}

const samples: Omit<PresetProject, 'totalSize' | 'totalFiles'>[] = [
  {
    id: 'cinema',
    title: '4K Cinema Reel — Commercial Shoot (2026)',
    badge: 'Video Production',
    rootFolder: {
      id: 'root-1',
      name: 'Cinema_Reel_2026_4K',
      type: 'folder',
      sizeBytes: 0,
      path: '/Cinema_Reel_2026_4K',
      selected: true,
      expanded: true,
      children: [
        {
          id: 'f-raw',
          name: '01_RED_RAW_Footage',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cinema_Reel_2026_4K/01_RED_RAW_Footage',
          selected: true,
          expanded: true,
          children: [
            {
              id: 'file-raw-1',
              name: 'A001_C001_1117_001.R3D',
              type: 'file',
              extension: 'R3D',
              sizeBytes: 17179869184,
              path: '/Cinema_Reel_2026_4K/01_RED_RAW_Footage/A001_C001_1117_001.R3D',
              selected: true,
            },
            {
              id: 'file-raw-2',
              name: 'A001_C002_1117_001.R3D',
              type: 'file',
              extension: 'R3D',
              sizeBytes: 25769803776,
              path: '/Cinema_Reel_2026_4K/01_RED_RAW_Footage/A001_C002_1117_001.R3D',
              selected: true,
            },
            {
              id: 'file-raw-3',
              name: 'A002_C001_1117_001.R3D',
              type: 'file',
              extension: 'R3D',
              sizeBytes: 25769803776,
              path: '/Cinema_Reel_2026_4K/01_RED_RAW_Footage/A002_C001_1117_001.R3D',
              selected: false,
            },
          ],
        },
        {
          id: 'f-proxies',
          name: '02_ProRes_Proxies',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cinema_Reel_2026_4K/02_ProRes_Proxies',
          selected: true,
          expanded: false,
          children: [
            {
              id: 'file-prx-1',
              name: 'Proxy_A001_C001.mov',
              type: 'file',
              extension: 'mov',
              sizeBytes: 2147483648,
              path: '/Cinema_Reel_2026_4K/02_ProRes_Proxies/Proxy_A001_C001.mov',
              selected: true,
            },
            {
              id: 'file-prx-2',
              name: 'Proxy_A001_C002.mov',
              type: 'file',
              extension: 'mov',
              sizeBytes: 3221225472,
              path: '/Cinema_Reel_2026_4K/02_ProRes_Proxies/Proxy_A001_C002.mov',
              selected: true,
            },
            {
              id: 'file-prx-3',
              name: 'Proxy_A002_C001.mov',
              type: 'file',
              extension: 'mov',
              sizeBytes: 3221225472,
              path: '/Cinema_Reel_2026_4K/02_ProRes_Proxies/Proxy_A002_C001.mov',
              selected: true,
            },
          ],
        },
        {
          id: 'f-audio',
          name: '03_MultiTrack_Audio',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cinema_Reel_2026_4K/03_MultiTrack_Audio',
          selected: true,
          expanded: false,
          children: [
            {
              id: 'file-aud-1',
              name: 'Boom_Mic_Take01.wav',
              type: 'file',
              extension: 'wav',
              sizeBytes: 820000000,
              path: '/Cinema_Reel_2026_4K/03_MultiTrack_Audio/Boom_Mic_Take01.wav',
              selected: true,
            },
            {
              id: 'file-aud-2',
              name: 'Lavalier_TalentA_Take01.wav',
              type: 'file',
              extension: 'wav',
              sizeBytes: 760000000,
              path: '/Cinema_Reel_2026_4K/03_MultiTrack_Audio/Lavalier_TalentA_Take01.wav',
              selected: true,
            },
            {
              id: 'file-aud-3',
              name: 'Lavalier_TalentB_Take01.wav',
              type: 'file',
              extension: 'wav',
              sizeBytes: 779296000,
              path: '/Cinema_Reel_2026_4K/03_MultiTrack_Audio/Lavalier_TalentB_Take01.wav',
              selected: true,
            },
          ],
        },
        {
          id: 'f-docs',
          name: '04_CallSheets_&_EDL',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cinema_Reel_2026_4K/04_CallSheets_&_EDL',
          selected: true,
          expanded: false,
          children: [
            {
              id: 'file-doc-1',
              name: 'ShotList_Day01_Final.pdf',
              type: 'file',
              extension: 'pdf',
              sizeBytes: 15728640,
              path: '/Cinema_Reel_2026_4K/04_CallSheets_&_EDL/ShotList_Day01_Final.pdf',
              selected: true,
            },
            {
              id: 'file-doc-2',
              name: 'Master_Timeline_Edit.xml',
              type: 'file',
              extension: 'xml',
              sizeBytes: 26271360,
              path: '/Cinema_Reel_2026_4K/04_CallSheets_&_EDL/Master_Timeline_Edit.xml',
              selected: true,
            },
          ],
        },
      ],
    },
  },
  {
    id: 'photos',
    title: 'High-Res Studio Photoshoot RAW (Sony ARW)',
    badge: 'Photography',
    rootFolder: {
      id: 'root-2',
      name: 'Studio_Fashion_Editorial_RAW',
      type: 'folder',
      sizeBytes: 0,
      path: '/Studio_Fashion_Editorial_RAW',
      selected: true,
      expanded: true,
      children: [
        {
          id: 'p-selects',
          name: 'Client_Selects_5Star',
          type: 'folder',
          sizeBytes: 0,
          path: '/Studio_Fashion_Editorial_RAW/Client_Selects_5Star',
          selected: true,
          expanded: true,
          children: [
            {
              id: 'img-1',
              name: 'DSC09412_Look1_Hero.ARW',
              type: 'file',
              extension: 'ARW',
              sizeBytes: 67108864,
              path: '/Studio_Fashion_Editorial_RAW/Client_Selects_5Star/DSC09412_Look1_Hero.ARW',
              selected: true,
            },
            {
              id: 'img-2',
              name: 'DSC09413_Look1_CloseUp.ARW',
              type: 'file',
              extension: 'ARW',
              sizeBytes: 67108864,
              path: '/Studio_Fashion_Editorial_RAW/Client_Selects_5Star/DSC09413_Look1_CloseUp.ARW',
              selected: true,
            },
            {
              id: 'img-3',
              name: 'DSC09455_Look2_Movement.ARW',
              type: 'file',
              extension: 'ARW',
              sizeBytes: 67108864,
              path: '/Studio_Fashion_Editorial_RAW/Client_Selects_5Star/DSC09455_Look2_Movement.ARW',
              selected: true,
            },
          ],
        },
        {
          id: 'p-all',
          name: 'Unedited_Camera_Roll',
          type: 'folder',
          sizeBytes: 0,
          path: '/Studio_Fashion_Editorial_RAW/Unedited_Camera_Roll',
          selected: false,
          expanded: false,
          children: [
            {
              id: 'img-un-1',
              name: 'DSC09001_RollA.ARW',
              type: 'file',
              extension: 'ARW',
              sizeBytes: 67108864,
              path: '/Studio_Fashion_Editorial_RAW/Unedited_Camera_Roll/DSC09001_RollA.ARW',
              selected: false,
            },
          ],
        },
      ],
    },
  },
  {
    id: 'blender',
    title: 'Cyberpunk Game Environment (Blender + Unreal 5)',
    badge: '3D & Gaming',
    rootFolder: {
      id: 'root-3',
      name: 'Cyberpunk_City_Environment_UE5',
      type: 'folder',
      sizeBytes: 0,
      path: '/Cyberpunk_City_Environment_UE5',
      selected: true,
      expanded: true,
      children: [
        {
          id: 'b-textures',
          name: '4K_PBR_Textures',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cyberpunk_City_Environment_UE5/4K_PBR_Textures',
          selected: true,
          expanded: true,
          children: [
            {
              id: 'tex-1',
              name: 'NeonSign_Albedo_4K.exr',
              type: 'file',
              extension: 'exr',
              sizeBytes: 268435456,
              path: '/Cyberpunk_City_Environment_UE5/4K_PBR_Textures/NeonSign_Albedo_4K.exr',
              selected: true,
            },
            {
              id: 'tex-2',
              name: 'WetAsphalt_Normal_4K.png',
              type: 'file',
              extension: 'png',
              sizeBytes: 134217728,
              path: '/Cyberpunk_City_Environment_UE5/4K_PBR_Textures/WetAsphalt_Normal_4K.png',
              selected: true,
            },
          ],
        },
        {
          id: 'b-models',
          name: 'Meshes_FBX',
          type: 'folder',
          sizeBytes: 0,
          path: '/Cyberpunk_City_Environment_UE5/Meshes_FBX',
          selected: true,
          expanded: false,
          children: [
            {
              id: 'mesh-1',
              name: 'HoverCar_Chassis_LOD0.fbx',
              type: 'file',
              extension: 'fbx',
              sizeBytes: 524288000,
              path: '/Cyberpunk_City_Environment_UE5/Meshes_FBX/HoverCar_Chassis_LOD0.fbx',
              selected: true,
            },
          ],
        },
      ],
    },
  },
];

export const PRESET_PROJECTS: PresetProject[] = samples.map(sample => {
  const totalFiles = prepareFolder(sample.rootFolder);
  return { ...sample, totalFiles, totalSize: formatSize(sample.rootFolder.sizeBytes) };
});

export interface FeatureItem {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
}

export const FEATURES: FeatureItem[] = [
  {
    icon: 'FolderTree',
    title: 'Selective File Explorer',
    subtitle: 'Selective Tree Download',
    description: 'Browse remote directory trees and pick individual files or subfolders with accurate byte counters before initiating transfers.',
    highlight: 'Review the selected size',
  },
  {
    icon: 'RotateCcw',
    title: 'Byte-Range Resume',
    subtitle: 'Resume Support',
    description: 'Resumes many interrupted downloads using partial files and HTTP Range requests; some transfers may restart.',
    highlight: 'Resume when supported',
  },
  {
    icon: 'ShieldCheck',
    title: 'Optional Integrity Checks',
    subtitle: 'Dropbox Content Hash',
    description: 'Checks file sizes and Dropbox content hashes when available.',
    highlight: 'Optional verification',
  },
  {
    icon: 'SearchCheck',
    title: 'Local Audit & Delta Skip',
    subtitle: 'Smart Drive Checking',
    description: 'Detects existing project files on your SSD, validates hashes, and downloads only new or altered files.',
    highlight: 'Fast offline verification',
  },
  {
    icon: 'FolderSync',
    title: 'Zero Account Quota',
    subtitle: 'Direct TLS Streaming',
    description: 'Streams directly from the shared link to your disk without copying files into your personal Dropbox account or consuming storage.',
    highlight: '0 MB quota consumed',
  },
  {
    icon: 'KeyRound',
    title: 'Browser OAuth & Password Unlock',
    subtitle: 'Frictionless Access',
    description: 'Direct browser-based authorization with automatic password detection for password-protected shared folders.',
    highlight: 'Secure 1-click login',
  },
];

export const COMPARISONS = [
  {
    feature: 'Download from Shared Links',
    outbox: true,
    dropboxWeb: true,
    officialClient: '(No link support)',
    rclone: '(Complex config)',
  },
  {
    feature: 'No Account Storage Quota Consumed',
    outbox: true,
    dropboxWeb: true,
    officialClient: '(Blocks if quota full)',
    rclone: true,
  },
  {
    feature: 'Selective Multi-Folder Hierarchy Selection',
    outbox: true,
    dropboxWeb: '(All-or-one only)',
    officialClient: '(Requires cloud sync)',
    rclone: '(CLI flags only)',
  },
  {
    feature: 'Bypasses 20 GB & 10,000 File Limits',
    outbox: true,
    dropboxWeb: '(Hard limit error)',
    officialClient: true,
    rclone: true,
  },
  {
    feature: 'No Zip File Extraction Needed',
    outbox: true,
    dropboxWeb: '(Forces massive .zip)',
    officialClient: true,
    rclone: true,
  },
  {
    feature: 'Reliable Pause & Byte-Level Resume',
    outbox: true,
    dropboxWeb: '(Restarts from 0%)',
    officialClient: true,
    rclone: true,
  },
  {
    feature: 'Smart Skip Existing / Already Downloaded Files',
    outbox: true,
    dropboxWeb: '(Re-downloads all)',
    officialClient: true,
    rclone: '(Requires flags)',
  },
  {
    feature: 'Download Directly to Any Drive (External / NAS)',
    outbox: true,
    dropboxWeb: '(Caches to C: Temp)',
    officialClient: '(Locked to Dropbox path)',
    rclone: true,
  },
  {
    feature: 'Optional File Integrity Check',
    outbox: true,
    dropboxWeb: '(No verification)',
    officialClient: '(No manual repair)',
    rclone: '(Manual scripting)',
  },
  {
    feature: 'Visual GUI with Live Transfer Telemetry & Logs',
    outbox: true,
    dropboxWeb: '(Basic browser bar)',
    officialClient: '(Tray icon only)',
    rclone: '(Terminal only)',
  },
];

export const FAQS = [
  {
    q: 'Do I need a paid Dropbox subscription or cloud storage quota?',
    a: 'No. Outbox works with any Dropbox account (including free Basic) and requires zero storage quota in your own Dropbox account. Files stream directly from the shared link to your local drive without taking up space in your personal cloud.'
  },
  {
    q: 'How does the automatic pause and resume mechanism work?',
    a: 'Outbox can resume many interrupted downloads using partial files and HTTP Range requests. Some transfers may restart.'
  },
  {
    q: 'How does cryptographic verification check downloads?',
    a: 'Outbox offers optional integrity verification using file sizes and Dropbox content hashes when available.'
  },
  {
    q: 'Are my files, tokens, or links sent through any third-party servers?',
    a: 'File contents are not routed through an Outbox-operated transfer proxy. The default sign-in flow passes a Dropbox authorization code through an Outbox website page. The app also contacts Outbox for updates and advertising and may contact advertising partners. See the Privacy Policy for details.'
  },
  {
    q: 'Which platforms and link formats are supported?',
    a: 'Outbox is available as a standalone executable for Windows 10/11, a native app for macOS, and can be run from source on Linux. It supports standard shared links (/scl/fo/..., /sh/...), team folders, and password-protected folders.'
  },
  {
    q: 'What does it mean that Outbox Downloader is in beta?',
    a: 'Outbox Downloader is currently in public beta while we continue refining edge-case handling, performance, and platform polish. Core features work today, and you can report bugs or share feedback anytime through our contact form.'
  }
];
