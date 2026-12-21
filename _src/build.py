import sys,os,re
import os
SRC=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.dirname(SRC)
HEAD='''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0a0b0a">
<link rel="icon" href="{{P}}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{{P}}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&family=Pinyon+Script&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{P}}assets/site.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Yo! BFF Snooker Lounge">
<meta property="og:locale" content="en_IN">
<meta property="og:image" content="https://yobffclub.in/assets/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://yobffclub.in/assets/og-image.jpg">'''
NAV='''<a class="skip" href="#main">Skip to content</a>
<header class="nav{{NAVCLS}}">
 <div class="nav-in">
  <a class="logo" href="{{H}}" aria-label="Yo! BFF home"><i aria-hidden="true"></i><span><b>Yo! BFF</b><small>Snooker Lounge</small></span></a>
  <nav class="links" aria-label="Main">
   <a href="{{H}}#experience">The Experience</a><a href="{{H}}#prices">Play</a><a href="{{H}}#membership">Membership</a><a href="{{H}}#cafe">Café</a><a href="{{P}}tabletally/"{{CUR_TT}}>TableTally</a><a href="{{H}}#story">Our Story</a><a href="{{P}}investors/"{{CUR_INV}}>Franchise &amp; Investors</a><a href="{{H}}#visit">Visit Us</a>
  </nav>
  <a class="btn gold desk mag" href="{{H}}#reserve">Reserve a Table</a>
  <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="sheet"><span></span></button>
 </div>
</header>
<div class="sheet" id="sheet">
 <a href="{{H}}">Home</a><a href="{{H}}#experience">The Experience</a><a href="{{H}}#prices">Play</a><a href="{{H}}#membership">Membership</a><a href="{{H}}#cafe">Café</a><a href="{{P}}tabletally/">TableTally</a><a href="{{H}}#story">Our Story</a><a href="{{P}}franchise/">Franchise</a><a href="{{P}}investors/">Investors</a><a href="{{H}}#visit">Visit Us</a>
 <a class="btn gold" href="{{H}}#reserve">Reserve a Table</a>
</div>'''
FOOT='''<footer>
 <div class="wrap">
  <div class="fbrand">
   <div><div class="big">Yo! BFF</div><div class="mot">PLAY. CONNECT. EXPERIENCE.</div><p style="margin-top:22px;font-size:15px"><span data-c="address"></span><br><a data-href="tel" href="tel:+919910146925" data-c="phone">+91 99101 46925</a> · <span data-c="hours"></span></p></div>
   <div><h4>Visit</h4><ul><li><a href="{{H}}#reserve">Reservations</a></li><li><a href="{{H}}#membership">Membership</a></li><li><a href="{{H}}#cafe">Café</a></li><li><a href="{{H}}#visit">Contact</a></li></ul></div>
   <div><h4>Business</h4><ul><li><a href="{{P}}tabletally/">TableTally</a></li><li><a href="{{P}}investors/">Investor Relations</a></li><li><a href="{{P}}franchise/">Franchise Opportunities</a></li></ul></div>
   <div><h4>Follow</h4><ul><li><a data-href="ig" href="https://www.instagram.com/yobff.snookerlounge/" rel="noopener">Instagram</a></li><li><a data-href="maps" href="https://www.google.com/maps/search/?api=1&amp;query=Yo+BFF+Snooker+Lounge+Sector+22+Gurugram" rel="noopener">Google Maps</a></li><li><a data-href="wa" href="https://wa.me/919910146925" rel="noopener">WhatsApp</a></li></ul></div>
  </div>
  <div class="fbase"><span>© <span data-c="year">2026</span> Yo! BFF Snooker Lounge, Gurugram</span><span><a href="{{P}}privacy/">Privacy Policy</a> · <a href="{{P}}terms/">Terms and Conditions</a></span></div>
 </div>
</footer>
<div class="sticky" aria-label="Quick actions"><a class="btn gold" href="{{H}}#reserve">Reserve a Table</a><a class="btn wa" data-href="wa" data-msg="Hi Yo! BFF, I'd like to book a table." href="https://wa.me/919910146925" aria-label="WhatsApp us"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z"/></svg></a></div>
<script src="{{P}}assets/content.js"></script>
{{EXTRA}}<script src="{{P}}assets/site.js" defer></script>'''
pages={'home.html':('index.html',''),'tabletally.html':('tabletally/index.html','../'),'investors.html':('investors/index.html','../'),'franchise.html':('franchise/index.html','../'),'privacy.html':('privacy/index.html','../'),'terms.html':('terms/index.html','../'),'404.html':('404.html','/')}
for src,(out,P) in pages.items():
    fp=os.path.join(SRC,src)
    if not os.path.exists(fp): continue
    s=open(fp).read()
    H = '' if P=='' else (P if P!='/' else '/')
    H = './' if P=='' else P
    s=s.replace('{{HEAD}}',HEAD).replace('{{NAV}}',NAV).replace('{{FOOT}}',FOOT)
    s=s.replace('{{NAVCLS}}','' if src=='home.html' else ' always')
    s=s.replace('{{CUR_TT}}',' aria-current="page"' if src=='tabletally.html' else '').replace('{{CUR_INV}}',' aria-current="page"' if src in('investors.html','franchise.html') else '')
    s=s.replace('{{EXTRA}}','<script src="{{P}}assets/metrics.js"></script>\n' if src=='investors.html' else '')
    s=s.replace('{{H}}',H).replace('{{P}}',P)
    o=os.path.join(OUT,out); os.makedirs(os.path.dirname(o) or OUT,exist_ok=True)
    open(o,'w').write(s); print('wrote',out)
