import type { Day } from "../types";

export const days: Day[] = [
  {
    day: 1,
    title: "Calculator de subnetting",
    level: "Ușor",
    tools: ["JavaScript", "Python", "CIDR"],
    description:
      "Construiește un calculator care primește o adresă IP cu prefix (ex. 192.168.1.0/24) și afișează masca, adresa de rețea, broadcast și numărul de host-uri.",
    goal: "Să înțelegi cum se transformă prefixul în mască și cum se calculează intervalul de adrese.",
    steps: [
      "Parsează IP-ul în 4 octeți și prefixul",
      "Transformă prefixul în mască binară",
      "Calculează rețeaua cu AND bit cu bit",
      "Calculează broadcast-ul și intervalul utilizabil",
    ],
    links: [
      {
        label: "Subnetting explicat",
        url: "https://www.freecodecamp.org/news/subnet-cheat-sheet-24-subnet-mask-30-26-27-29-and-other-ip-address-cheat-sheets/",
      },
    ],
  },
  {
    day: 2,
    title: "Handshake TCP în Wireshark",
    level: "Ușor",
    tools: ["Wireshark", "curl"],
    description:
      "Capturează traficul către un site și identifică pachetele SYN, SYN-ACK și ACK.",
    goal: "Să vezi concret cum se stabilește o conexiune TCP.",
    steps: [
      "Pornește captura pe interfața activă",
      "Rulează curl http://example.com",
      "Filtrează cu tcp.flags.syn == 1",
      "Notează numerele de secvență",
    ],
    links: [],
  },
  {
    day: 3,
    title: "Traceroute în Python",
    level: "Mediu",
    tools: ["Python", "sockets", "ICMP"],
    description:
      "Implementează propriul traceroute trimițând pachete cu TTL crescător.",
    goal: "Să înțelegi rolul TTL și al mesajelor ICMP Time Exceeded.",
    steps: [
      "Creează un socket UDP de trimitere și unul raw ICMP de primire",
      "Trimite pachete cu TTL 1, 2, 3...",
      "Citește adresa routerului care răspunde",
      "Oprește-te când ajungi la destinație",
    ],
    links: [],
  },
  {
    day: 4,
    title: "Client și Server TCP cu sockets",
    level: "Ușor",
    tools: ["Python", "sockets", "TCP"],
    description:
      "Scrie o aplicație client-server în care clientul trimite mesaje text, iar serverul le primește și răspunde înapoi.",
    goal: "Să înțelegi ciclul de viață al unei conexiuni TCP (bind, listen, accept, connect).",
    steps: [
      "Creează un socket TCP pe server și leagă-l de un IP și port",
      "Ascultă conexiunile și acceptă un client",
      "Conectează clientul la server și trimite un mesaj",
      "Închide conexiunea curat după schimbul de date",
    ],
    links: [],
  },
  {
    day: 5,
    title: "Chat UDP",
    level: "Ușor",
    tools: ["Python", "sockets", "UDP"],
    description:
      "Construiește un chat simplu între două terminale folosind protocolul UDP, fără conexiune persistentă.",
    goal: "Să observi diferența dintre comunicarea orientată pe conexiune (TCP) și cea fără conexiune (UDP).",
    steps: [
      "Inițializează socket-uri cu flag-ul SOCK_DGRAM",
      "Folosește metodele sendto() și recvfrom() cu adresa destinatarului",
      "Adaugă threading pentru a putea trimite și primi mesaje simultan",
      "Testează ce se întâmplă dacă închizi unul dintre clienți",
    ],
    links: [],
  },
  {
    day: 6,
    title: "Server HTTP minimal fără framework",
    level: "Mediu",
    tools: ["Python", "TCP", "HTTP"],
    description:
      "Creează un server web de la zero peste socket-uri TCP care răspunde la cereri GET și servește o pagină HTML.",
    goal: "Să înțelegi structura text a cererilor și răspunsurilor HTTP (status line, headers, body).",
    steps: [
      "Ascultă conexiuni TCP pe portul 8080",
      "Citește și parsează prima linie a cererii (ex. GET /index.html HTTP/1.1)",
      "Construiește un răspuns valid cu codul 200 OK și header-ul Content-Type",
      "Trimite conținutul unui fișier HTML și închide socket-ul",
    ],
    links: [],
  },
  {
    day: 7,
    title: "DNS lookup tool și analiză cu dig",
    level: "Mediu",
    tools: ["Python", "dig", "DNS"],
    description:
      "Construiește un mic utilitar care interoghează un server DNS pentru înregistrări A/AAAA și compară rezultatul cu comanda dig.",
    goal: "Să înțelegi cum sunt construite pachetele DNS la nivel de octeți și cum funcționează rezoluția numelor.",
    steps: [
      "Rulează dig +trace example.com în terminal pentru a vedea ierarhia DNS",
      "Construiește manual header-ul și secțiunea Question a unui pachet DNS în Python",
      "Trimite pachetul prin UDP către 8.8.8.8 pe portul 53",
      "Parsează răspunsul binar pentru a extrage adresa IP",
    ],
    links: [],
  },
  {
    day: 8,
    title: "Port scanner local",
    level: "Mediu",
    tools: ["Python", "sockets", "TCP"],
    description:
      "Scanează un interval de porturi pe o mașină din rețeaua ta locală pentru a identifica serviciile active.",
    goal: "Să înțelegi cum funcționează verificarea porturilor deschise și optimizarea prin concurență.",
    steps: [
      "Definește IP-ul țintă (ex. 127.0.0.1 sau un device din LAN) și intervalul de porturi",
      "Încearcă o conexiune TCP (connect_ex) cu un timeout scurt pe fiecare port",
      "Afișează porturile care returnează codul 0 (deschis)",
      "Folosește ThreadPoolExecutor pentru a accelera scanarea",
    ],
    links: [],
  },
  {
    day: 9,
    title: "Packet sniffer cu Scapy",
    level: "Mediu",
    tools: ["Python", "Scapy"],
    description:
      "Capturează și inspectează pachete în timp real direct din Python, extrăgând adresele IP sursă/destinație și protocoalele.",
    goal: "Să manipulezi și să analizezi straturile rețelei (Ethernet, IP, TCP/UDP) programatic.",
    steps: [
      "Instalează biblioteca Scapy și rulează scriptul cu drepturi de administrator",
      "Folosește funcția sniff() cu un callback pentru fiecare pachet capturat",
      "Verifică prezența layer-ului IP și extrage src, dst și proto",
      "Adaugă un filtru BPF (ex. 'tcp port 80') pentru a izola traficul web",
    ],
    links: [],
  },
  {
    day: 10,
    title: "Simulare rețea: 2 LAN-uri și un router",
    level: "Ușor",
    tools: ["Cisco Packet Tracer"],
    description:
      "Conectează două rețele locale diferite printr-un router și configurează adresele IP astfel încât PC-urile să comunice.",
    goal: "Să înțelegi rolul Default Gateway-ului și cum rutează un router pachetele între subrețele.",
    steps: [
      "Adaugă 1 router, 2 switch-uri și câte 2 PC-uri în fiecare rețea",
      "Configurează două subrețele distincte (ex. 192.168.1.0/24 și 192.168.2.0/24)",
      "Setează IP-urile pe interfețele routerului și activează-le (no shutdown)",
      "Configurează Default Gateway pe PC-uri și testează conectivitatea cu ping",
    ],
    links: [],
  },
  {
    day: 11,
    title: "Configurare VLAN-uri și Router-on-a-Stick",
    level: "Mediu",
    tools: ["Cisco Packet Tracer", "VLAN"],
    description:
      "Segmentează o rețea fizică în mai multe rețele logice (VLAN-uri) și permite comunicarea între ele printr-un link trunk.",
    goal: "Să înțelegi izolarea traficului la nivel Layer 2 și rutarea inter-VLAN.",
    steps: [
      "Creează două VLAN-uri pe switch (ex. VLAN 10 - Admin, VLAN 20 - Guest)",
      "Asignează porturile PC-urilor în modul access pe VLAN-urile corespunzătoare",
      "Configurează portul spre router în modul trunk",
      "Creează subinterfețe pe router cu încapsulare dot1Q pentru rutare între VLAN-uri",
    ],
    links: [],
  },
  {
    day: 12,
    title: "Server DHCP configurat de la zero",
    level: "Mediu",
    tools: ["Linux", "isc-dhcp-server", "dnsmasq"],
    description:
      "Configurează un server DHCP pe o mașină Linux (sau într-un VM) care alocă automat IP-uri clienților din rețea.",
    goal: "Să înțelegi procesul DORA (Discover, Offer, Request, Acknowledge) de alocare dinamică a adreselor.",
    steps: [
      "Instalează un daemon DHCP (ex. dnsmasq sau isc-dhcp-server) pe un VM",
      "Definește intervalul de adrese (pool), masca, gateway-ul și serverul DNS",
      "Pornește serviciul și conectează un al doilea VM setat pe obținere automată IP",
      "Verifică fișierul de lease-uri pentru a vedea adresa MAC asociată IP-ului",
    ],
    links: [],
  },
  {
    day: 13,
    title: "NAT și PAT explicat și simulat",
    level: "Mediu",
    tools: ["Cisco Packet Tracer", "iptables"],
    description:
      "Configurează traducerea adreselor private într-o adresă publică pentru a permite accesul la internet al unei rețele locale.",
    goal: "Să înțelegi cum funcționează NAT overload (PAT) folosind tabela de translatare a porturilor.",
    steps: [
      "Configurează o rețea internă cu IP-uri private și o interfață externă simulată ca ISP",
      "Definește interfețele inside și outside pe router",
      "Creează un ACL care permite traficul din subrețeaua internă",
      "Activează NAT overload și verifică tabela cu show ip nat translations",
    ],
    links: [],
  },
  {
    day: 14,
    title: "Rețele Docker custom",
    level: "Ușor",
    tools: ["Docker", "Bridge Network"],
    description:
      "Creează o rețea izolată în Docker și conectează două containere care comunică între ele folosind numele containerului (DNS intern).",
    goal: "Să înțelegi cum gestionează Docker interfețele virtuale, bridge-urile și rezoluția DNS între containere.",
    steps: [
      "Creează o rețea nouă folosind docker network create retea-test",
      "Pornește un container (ex. nginx sau alpine) atașat la această rețea",
      "Pornește un al doilea container în aceeași rețea",
      "Dă ping din al doilea container către primul folosind numele lui, nu IP-ul",
    ],
    links: [],
  },
  {
    day: 15,
    title: "Reverse Proxy cu Nginx",
    level: "Mediu",
    tools: ["Nginx", "Linux", "HTTP"],
    description:
      "Configurează Nginx să primească cereri pe portul 80 și să le redirecționeze către o aplicație backend care rulează pe alt port.",
    goal: "Să înțelegi rolul unui reverse proxy în securitate, rutare și ascunderea serviciilor interne.",
    steps: [
      "Pornește un server local (ex. serverul HTTP din Ziua 6) pe portul 8080",
      "Instalează Nginx și creează un fișier de configurare în sites-available",
      "Folosește directiva proxy_pass http://127.0.0.1:8080 în blocul location",
      "Adaugă headerele X-Real-IP și X-Forwarded-For și reîncarcă Nginx",
    ],
    links: [],
  },
  {
    day: 16,
    title: "Chat în timp real cu WebSockets",
    level: "Mediu",
    tools: ["JavaScript", "Python", "WebSockets"],
    description:
      "Construiește o aplicație web de chat bidirecțională unde mesajele apar instantaneu fără refresh.",
    goal: "Să înțelegi cum se face upgrade de la HTTP la WebSocket și comunicarea full-duplex.",
    steps: [
      "Creează un server WebSocket (folosind biblioteca ws în Node.js sau websockets în Python)",
      "Păstrează o listă cu toți clienții conectați activ",
      "Când un client trimite un mesaj, fă broadcast către toți ceilalți clienți",
      "Construiește o interfață HTML/JS simplă care se conectează la ws://localhost",
    ],
    links: [],
  },
  {
    day: 17,
    title: "Dashboard de monitorizare latență și jitter",
    level: "Mediu",
    tools: ["Python", "JavaScript", "ICMP"],
    description:
      "Măsoară periodic timpul de răspuns (RTT) și variația acestuia (jitter) către mai multe servere și afișează-le grafic.",
    goal: "Să înțelegi metricile de calitate a rețelei dincolo de simpla conectivitate.",
    steps: [
      "Scrie un script care trimite ping-uri către 3-4 servere (ex. 1.1.1.1, 8.8.8.8)",
      "Calculează media latenței și jitter-ul (diferența dintre latențe consecutive)",
      "Expune datele printr-un mic API JSON",
      "Afișează valorile în timp real într-o pagină web cu grafice",
    ],
    links: [],
  },
  {
    day: 18,
    title: "VPN WireGuard între două mașini",
    level: "Greu",
    tools: ["WireGuard", "Linux", "Cryptography"],
    description:
      "Configurează un tunel VPN criptat point-to-point între două mașini (ex. laptop și un VPS sau două VM-uri).",
    goal: "Să înțelegi criptografia cu chei publice/private în rețelistică și rutarea prin interfețe virtuale (wg0).",
    steps: [
      "Instalează wireguard pe ambele mașini și generează perechile de chei (wg genkey)",
      "Creează fișierul wg0.conf pe server cu o subrețea privată (ex. 10.0.0.1/24)",
      "Configurează clientul (10.0.0.2/24) adăugând cheia publică și IP-ul serverului",
      "Activează tunelul cu wg-quick up wg0 și testează ping-ul pe IP-urile interne",
    ],
    links: [],
  },
  {
    day: 19,
    title: "Firewall cu iptables sau nftables",
    level: "Greu",
    tools: ["Linux", "iptables", "nftables"],
    description:
      "Securizează un server Linux scriind reguli de filtrare a pachetelor care blochează tot traficul nedorit.",
    goal: "Să înțelegi cum funcționează lanțurile (INPUT, OUTPUT, FORWARD) și firewall-urile stateful.",
    steps: [
      "Permite traficul pe interfața loopback și conexiunile deja stabilite (ESTABLISHED, RELATED)",
      "Deschide explicit doar porturile necesare (ex. 22 pentru SSH, 80/443 pentru web)",
      "Setează politica implicită (default policy) pe DROP pentru lanțul INPUT",
      "Testează regulile cu nmap de pe altă mașină pentru a confirma blocarea",
    ],
    links: [],
  },
  {
    day: 20,
    title: "TLS: Certificat self-signed și HTTPS local",
    level: "Mediu",
    tools: ["OpenSSL", "Nginx", "TLS"],
    description:
      "Generează propriul certificat SSL/TLS și configurează un server web local să servească trafic criptat prin HTTPS.",
    goal: "Să înțelegi rolul certificatelor digitale, al cheilor private și al criptării traficului web.",
    steps: [
      "Folosește comanda openssl req -x509 pentru a genera o cheie privată și un certificat",
      "Configurează Nginx să asculte pe portul 443 cu opțiunea ssl",
      "Indică căile către fișierele .crt și .key în configurație",
      "Accesează https://localhost și inspectează detaliile certificatului în browser",
    ],
    links: [],
  },
  {
    day: 21,
    title: "Load Balancer simplu",
    level: "Greu",
    tools: ["Python", "Nginx", "HTTP"],
    description:
      "Distribuie traficul primit de la clienți către 3 instanțe backend diferite folosind algoritmul Round Robin.",
    goal: "Să înțelegi cum se scalează aplicațiile web și cum se gestionează disponibilitatea serverelor.",
    steps: [
      "Pornește 3 instanțe ale unui server web simplu pe porturile 8001, 8002 și 8003",
      "Scrie un proxy în Python (sau configurează upstream în Nginx) care primește cereri pe portul 8000",
      "Implementează rotația cererilor între cele 3 porturi (Round Robin)",
      "Adaugă un health-check care sare peste un backend dacă acesta este oprit",
    ],
    links: [],
  },
  {
    day: 22,
    title: "Monitorizare rețea cu Prometheus",
    level: "Greu",
    tools: ["Prometheus", "Node Exporter", "Grafana"],
    description:
      "Colectează metrici de sistem și de rețea (trafic, erori de pachete, conexiuni) și vizualizează-le într-un dashboard.",
    goal: "Să înțelegi observabilitatea în rețele și colectarea metricilor de tip time-series.",
    steps: [
      "Pornește Node Exporter pe mașina monitorizată pentru a expune metricile hardware și de rețea",
      "Configurează Prometheus să facă scrape la endpoint-ul /metrics",
      "Interoghează rata de transfer a rețelei folosind limbajul PromQL",
      "Conectează Grafana la Prometheus pentru a construi un grafic vizual",
    ],
    links: [],
  },
  {
    day: 23,
    title: "Comunicare IoT cu MQTT și ESP32",
    level: "Mediu",
    tools: ["ESP32", "Mosquitto", "MQTT"],
    description:
      "Conectează un microcontroler ESP32 la un broker MQTT local pentru a trimite date de la senzori și a primi comenzi.",
    goal: "Să înțelegi arhitectura Publish/Subscribe și protocoalele lightweight folosite în IoT.",
    steps: [
      "Instalează și pornește broker-ul Mosquitto pe PC-ul tău",
      "Programează ESP32 (în Arduino IDE sau MicroPython) să se conecteze la Wi-Fi și la broker",
      "Publică un mesaj pe un topic (ex. senzori/temperatura) de pe ESP32",
      "Abonează-te la acel topic din terminal cu mosquitto_sub pentru a vedea datele",
    ],
    links: [],
  },
  {
    day: 24,
    title: "Mini-proiect final: Rețea completă documentată",
    level: "Greu",
    tools: ["Draw.io", "Docker", "Nginx", "WireGuard"],
    description:
      "Proiectează, implementează și documentează o arhitectură completă care combină rutarea, securitatea, proxy-ul și monitorizarea.",
    goal: "Să integrezi toate conceptele învățate într-un sistem coerent și ușor de înțeles de către alți ingineri.",
    steps: [
      "Desenează diagrama topologiei rețelei cu toate IP-urile, porturile și fluxurile de date",
      "Configurează serviciile în containere (Reverse Proxy, backend-uri, monitorizare)",
      "Securizează accesul extern printr-un tunel VPN și reguli de firewall",
      "Scrie un fișier README complet cu arhitectura, deciziile tehnice și pașii de testare",
    ],
    links: [],
  },
];
