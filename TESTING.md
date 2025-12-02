# Animation & Interaction Testing Guide

## Prerequisites

### Install Node.js
1. Download Node.js from: https://nodejs.org/
2. Install Node.js 18.x or higher
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Install Dependencies
```bash
cd "c:\Users\user\Desktop\kkh\후원회페이지2"
npm install
```

### Start Development Server
```bash
npm run dev
```

Then open: http://localhost:3000

---

## Test Checklist

### ✅ Hero Section Tests

#### Particle Background
- [ ] **Particle Animation**: Particles should continuously float and move
- [ ] **Mouse Interaction**: Move mouse over particles - they should avoid cursor
- [ ] **Particle Connections**: Red lines should connect nearby particles
- [ ] **Performance**: Animation should run smoothly at 60fps
- [ ] **Responsive**: Particle count should adjust on window resize

#### Text Animations
- [ ] **Headline Entrance**: "이정훈과 함께하는 새로운 울산" should slide up and fade in
- [ ] **Delay Timing**: Subheadline should appear after headline
- [ ] **Red Text Effect**: "새로운 울산" text should have red glow
- [ ] **Smooth Easing**: Animations should use smooth easing curves

#### CTA Buttons
- [ ] **Button Entrance**: Buttons should scale in with bounce effect
- [ ] **Hover Effect - 후원하기**: Red glow shadow on hover
- [ ] **Hover Effect - 당원가입**: Should change from white to red background
- [ ] **Click - 후원하기**: Should smooth scroll to donation section
- [ ] **Click - 당원가입**: Should open ondang.peoplepowerparty.kr in new tab

#### Scroll Indicator
- [ ] **Bounce Animation**: Arrow should continuously bounce
- [ ] **Color**: Should be PPP red (#E61E2B)

---

### ✅ Smooth Scrolling (Lenis)

- [ ] **Smooth Movement**: Scrolling should feel smooth and eased
- [ ] **Wheel Scroll**: Mouse wheel should trigger smooth scroll
- [ ] **Trackpad Scroll**: Should work smoothly on trackpad
- [ ] **Mobile Scroll**: Touch scroll should be smooth on mobile devices
- [ ] **Scroll Speed**: Duration should be ~1.2 seconds

---

### ✅ Donation Info Section Tests

#### Scroll Trigger
- [ ] **Entrance Animation**: Section should fade in when scrolling into view
- [ ] **Trigger Point**: Should animate at ~80% scroll position

#### Account Copy Feature
- [ ] **Click Copy Button**: Should copy "301-0376-9746-21" to clipboard
- [ ] **Toast Notification**: Button text should change to "복사 완료!"
- [ ] **Auto Reset**: Button should reset after 2 seconds
- [ ] **Paste Test**: Try pasting - should paste the account number

#### Tax Benefits Animation
- [ ] **Stagger Effect**: Each benefit item should appear sequentially
- [ ] **Check Icons**: Red check circle icons should appear
- [ ] **Timing**: Stagger delay should be ~0.15s between items

#### Hover Effects
- [ ] **Account Card Glow**: Red glow shadow on hover
- [ ] **Copy Button Scale**: Button should scale up slightly on hover

---

### ✅ Profile Section Tests

#### Image 3D Tilt Effect
- [ ] **Mouse Move**: Profile image should tilt based on mouse position
- [ ] **Perspective**: Should have 3D perspective effect
- [ ] **Smooth Transition**: Tilt should smoothly follow mouse
- [ ] **Reset on Leave**: Should return to original position when mouse leaves
- [ ] **Hover Scale**: Image should scale up slightly on hover

#### Career Timeline
- [ ] **Scroll Entrance**: Career items should stagger in from left
- [ ] **Red Border**: Each item should have red left border
- [ ] **Hover Effect**: Background should brighten on hover
- [ ] **Icons**: Each item should have appropriate icon (GraduationCap, Briefcase, etc.)

---

### ✅ Social Media Section Tests

#### Icon Grid
- [ ] **Bounce Entrance**: Icons should bounce in when section appears
- [ ] **Stagger Effect**: Each icon should appear sequentially
- [ ] **Hover Scale**: Icons should scale up on hover
- [ ] **Border Color**: Border should change to red on hover
- [ ] **Background Change**: Background should turn red on hover
- [ ] **External Links**: Each icon should link properly (even if placeholder)

#### Social Platforms to Test
- [ ] YouTube icon and link
- [ ] Facebook icon and link
- [ ] Instagram icon and link
- [ ] Threads icon and link
- [ ] TikTok icon and link

#### 1분 팩트 Section
- [ ] **Card Hover**: Entire card should have red glow on hover
- [ ] **Video Thumbnail**: Thumbnail should scale on hover
- [ ] **YouTube Icon**: Play icon should scale on hover
- [ ] **CTA Button**: "1분 팩트 보러가기" button should have glow effect

---

### ✅ News Articles Section Tests

#### Card Grid
- [ ] **Responsive Grid**: 3 columns on desktop, 2 on tablet, 1 on mobile
- [ ] **Stagger Entrance**: Cards should appear sequentially
- [ ] **Scroll Trigger**: Should animate at ~85% scroll position

#### Card Interactions
- [ ] **Hover Lift**: Card should move up on hover (-translate-y-2)
- [ ] **Border Color**: Border should change to red on hover
- [ ] **Red Glow**: Shadow should appear on hover
- [ ] **Title Color**: Title should turn red on hover
- [ ] **Arrow Animation**: External link arrow should slide right on hover

#### Content Display
- [ ] **Title Clamp**: Title should clamp to 2 lines
- [ ] **Excerpt Clamp**: Excerpt should clamp to 3 lines
- [ ] **Source Badge**: Source name should appear in top-right
- [ ] **Date Display**: Date should appear at bottom

---

### ✅ CTA Section Tests

#### Button Animations
- [ ] **Entrance**: Both buttons should slide up and fade in
- [ ] **Scroll Trigger**: Should animate when section appears

#### 국민의힘 홈페이지 Button
- [ ] **Base Style**: Red gradient background
- [ ] **Hover Effect**: Larger red glow shadow
- [ ] **Scale Transform**: Should scale up slightly (1.05)
- [ ] **Icon Rotation**: External link icon should rotate on hover
- [ ] **Link**: Should open peoplepowerparty.kr in new tab

#### 당원가입 Button
- [ ] **Pulse Animation**: Should continuously pulse (animate-pulse-slow)
- [ ] **Color Transition**: Should change from white to red on hover
- [ ] **Icon Transform**: UserPlus icon should scale up on hover
- [ ] **Text Color**: Text should change from red to white on hover
- [ ] **Link**: Should open ondang.peoplepowerparty.kr in new tab

---

### ✅ Responsive Design Tests

#### Mobile (< 640px)
- [ ] **Hero Text**: Should stack and reduce font size
- [ ] **CTA Buttons**: Should stack vertically and be full-width
- [ ] **Donation Cards**: Should stack vertically
- [ ] **Profile Layout**: Image and text should stack
- [ ] **Social Icons**: Should wrap appropriately
- [ ] **Article Grid**: Should show 1 column
- [ ] **CTA Buttons**: Should stack vertically

#### Tablet (640px - 1024px)
- [ ] **Donation Cards**: Should be 2 columns
- [ ] **Profile Layout**: Should be 2 columns
- [ ] **Article Grid**: Should show 2 columns
- [ ] **Touch Targets**: All buttons should be at least 44px

#### Desktop (> 1024px)
- [ ] **All Sections**: Should use appropriate max-width containers
- [ ] **Article Grid**: Should show 3 columns
- [ ] **Hover States**: All hover effects should work

---

### ✅ Performance Tests

#### Animation Performance
- [ ] **60 FPS**: Open DevTools > Performance, animations should run at 60fps
- [ ] **No Jank**: Smooth scrolling with no stuttering
- [ ] **Particle Count**: Check particle count scales with screen size
- [ ] **Memory Usage**: Check for memory leaks during extended scrolling

#### Page Load
- [ ] **Fast Initial Load**: Page should load in < 3 seconds
- [ ] **No Layout Shift**: Content shouldn't jump during load
- [ ] **Image Loading**: Profile photo should load progressively

---

### ✅ Browser Compatibility Tests

Test on the following browsers:

- [ ] **Chrome** (latest version)
- [ ] **Edge** (latest version)
- [ ] **Firefox** (latest version)
- [ ] **Safari** (latest version)
- [ ] **Mobile Safari** (iOS)
- [ ] **Chrome Mobile** (Android)

---

### ✅ Accessibility Tests

#### Keyboard Navigation
- [ ] **Tab Navigation**: All buttons should be focusable
- [ ] **Enter Key**: Should activate buttons
- [ ] **Focus Indicators**: Visible focus state on all interactive elements

#### Screen Reader
- [ ] **Image Alt Text**: Profile photo has alt="이정훈 의원"
- [ ] **Link Descriptions**: All links have meaningful text
- [ ] **Heading Structure**: Proper h1, h2, h3 hierarchy

#### Reduced Motion
- [ ] Test with `prefers-reduced-motion` setting enabled
- [ ] Animations should be minimal or disabled

---

## Known Issues to Check

### Potential Issues
- [ ] **Particle Performance**: On low-end devices, particles might slow down
- [ ] **Copy to Clipboard**: May not work on older browsers (needs HTTPS)
- [ ] **3D Tilt**: May not work on touch devices
- [ ] **Smooth Scroll**: May conflict with browser default on some systems

---

## Testing Tools

### Browser DevTools
```javascript
// Check Lenis is running
console.log(window.lenis);

// Check GSAP ScrollTrigger
console.log(ScrollTrigger.getAll());

// Monitor animation frames
// Open DevTools > Performance > Record
```

### Lighthouse Audit
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

**Target Scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 90

---

## Quick Visual Test

When you first load the page, you should see:

1. ✨ **Immediate**: Particles floating against dark gradient
2. ⏱️ **0.3s**: Headline slides up
3. ⏱️ **0.7s**: Subheadline appears
4. ⏱️ **1.1s**: Buttons bounce in
5. 🖱️ **Mouse Move**: Particles react to cursor
6. 📜 **Scroll**: Each section animates smoothly into view

---

## Reporting Issues

If you find any issues, note:
1. **What happened**: Describe the issue
2. **Expected behavior**: What should happen
3. **Browser & Version**: Which browser you're using
4. **Screen size**: Desktop, tablet, or mobile
5. **Steps to reproduce**: How to trigger the issue

---

## Next Steps After Testing

1. ✅ Fix any identified issues
2. 🔄 Update placeholder URLs (social media, news articles)
3. 🎨 Adjust animation timing if needed
4. 📊 Run Lighthouse audit
5. 🚀 Deploy to production
