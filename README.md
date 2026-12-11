# react-mtcaptcha

React MTCaptcha component for Vite, CRA, and other React apps. [MTCaptcha](https://www.mtcaptcha.com/) protects forms against spam and automated abuse. Use it on login, registration, forgot password, comments, contact forms, and any custom form.

The component injects the MTCaptcha client scripts and renders the widget. Token checks stay on the server through `react-mtcaptcha/server`.

## Why MTCaptcha

- GDPR compliance
- Enterprise friendly
- Accessibility compliance
- Adaptive risk engine
- High availability around the world

Learn more at [mtcaptcha.com](https://www.mtcaptcha.com/). Integration details are in the [developer guide](https://docs.mtcaptcha.com/dev-guide-quickstart).

## Forms you can protect

- Login form protection
- Registration form protection
- Comments form protection
- Forgot password form protection
- Contact form protection
- Any custom form you want to secure

## Installation

Requires React 18 or newer.

```bash
npm install react-mtcaptcha
```

```bash
yarn add react-mtcaptcha
```

Create a site key in the [MTCaptcha Admin Console](https://admin.mtcaptcha.com/) and allow your development host, including `localhost`.

## Basic usage

```tsx
import { useState } from 'react';
import { MTCaptcha, type MTCaptchaState } from 'react-mtcaptcha';

export function LoginForm() {
  const [token, setToken] = useState<string | null>(null);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        await fetch('/api/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ verifiedToken: token }),
        });
      }}
    >
      <MTCaptcha
        config = {{
        "sitekey": "<YOUR SITEKEY>",
        "action": "login",
        "domId": "mtcaptchatest",
        "customLangText": {
          "en": {
            "inputPrompt": "Enter text fryvtfftftrfom image"
          }
        }
      }}
        sitekey="YOUR_SITE_KEY"
        action="login.submit"
        verifiedCallback={(state: MTCaptchaState) => setToken(state.verifiedToken)}
        verifyexpiredCallback={() => setToken(null)}
        errorCallback={(state) => console.error(state.statusDesc)}
      />
      <button type="submit" disabled={!token}>
        Continue
      </button>
    </form>
  );
}
```

The component injects the MTCaptcha scripts once and renders a `div.mtcaptcha` anchor.

## Server verification

Keep `MTCAPTCHA_PRIVATE_KEY` on the server. Do not expose it to the browser.

```ts
import { verifyMTCaptchaToken } from 'react-mtcaptcha/server';

export async function POST(request: Request) {
  const body = (await request.json()) as { verifiedToken?: string };
  const result = await verifyMTCaptchaToken({
    privateKey: process.env.MTCAPTCHA_PRIVATE_KEY ?? '',
    token: body.verifiedToken ?? '',
  });

  return Response.json(result, { status: result.success ? 200 : 403 });
}
```

| Option | Description |
| --- | --- |
| `privateKey` | Site private key. Required. |
| `token` | Verified token from the widget. Required. |
| `explicitAcl` | When `true`, calls `service2.mtcaptcha.com` for firewall rules that need fixed IPs. |
| `tokenExpireMiniSec` | Integer from 1 to 1200. Extends token lifetime only past the default. |
| `tokenDuplicateCallMaxCount` | Integer from 1 to 20. Allows more than one CheckToken call per token. |

Import `react-mtcaptcha/server` only from API routes or backend handlers. The helpers throw if they run in the browser.

`readVerifiedToken` can pull a token from a JSON body or form object. It checks `mtcaptcha-verifiedtoken`, `verifiedToken`, then `token`.

## Props

The component sets `render` to `explicit` and renders the anchor when it mounts.

| Name | Config key | Type | Required | Default | Description |
| --- | --- | --- | --- | --- | --- |
| `sitekey` | `sitekey` | `string` | Yes | — | Site key from the MTCaptcha Admin Console. |
| `id` | render queue id | `string` | No | generated | DOM id used for explicit render. |
| `className` | — | `string` | No | — | Extra class names on the anchor. The anchor always includes `mtcaptcha`. |
| `enableTestMode` | `enableTestMode` | `string` | No | — | Test key from the Admin Console, next to the private key. |
| `lang` | `lang` | `string` | No | — | Active language code, for example `en`, `fr`, or `ta`. |
| `customLangText` | `customLangText` | `MTCaptchaCustomLangText` | No | — | Label overrides keyed by language code. |
| `customAccessibilityText` | `customAccessibilityText` | `MTCaptchaCustomAccessibilityText` | No | — | Screen-reader labels keyed by language, then by `default` or a widget state. |
| `customFonts` | `customFonts` | `MTCaptchaCustomFonts` | No | — | Default font family and custom font files for the widget. |
| `customStyle` | `customStyle` | `MTCaptchaCustomStyle` | No | — | Color, font, and border overrides. |
| `theme` | `theme` | see below | No | `basic` | Preset widget theme. |
| `challengeType` | `challengeType` | `'imageonly' \| 'standard'` | No | `standard` | Use `imageonly` to force image challenges. |
| `action` | `action` | `string` | No | — | Action tag. Must match `^[a-zA-Z0-9\-_. ,]{1,30}$`. |
| `widgetSize` | `widgetSize` | `'mini' \| 'standard'` | No | `standard` | Widget size. |
| `miniFormWidth` | `miniFormWidth` | `number` | No | responsive | Mini widget width, from 265 to 600. |
| `miniFormHeight` | `miniFormHeight` | `number` | No | `45` | Mini widget height, from 42 to 55. |
| `loadAnimation` | `loadAnimation` | `boolean` | No | `true` | Set to `false` to disable the loading animation. |
| `autoFadeOuterText` | `autoFadeOuterText` | `boolean` | No | — | When `true`, outer text fades on its own. |
| `lowFrictionInvisible` | `lowFrictionInvisible` | `'force-visible' \| 'force-invisible'` | No | — | Visibility override when low-friction invisible mode is enabled. |
| `autoFormValidate` | `autoFormValidate` | `boolean` | No | — | Blocks HTML form submit until the captcha is complete. |
| `jsloadedCallback` | `jsloaded-callback` | `(state) => void` | No | — | The MTCaptcha script has loaded. |
| `renderedCallback` | `rendered-callback` | `(state) => void` | No | — | The widget was rendered. It may not fire when the captcha stays invisible. |
| `verifiedCallback` | `verified-callback` | `(state) => void` | No | — | The user is verified. `state.verifiedToken` is set. |
| `verifyexpiredCallback` | `verifyexpired-callback` | `(state) => void` | No | — | The last verified token expired. |
| `errorCallback` | `error-callback` | `(state) => void` | No | — | A widget, site key, or connection error occurred. Also called when the client script fails to load. |

`theme` accepts `basic`, `overcast`, `neowhite`, `goldbezel`, `blackmoon`, `darkruby`, `touchoforange`, `caribbean`, `woodyallen`, `chrome`, or `highcontrast`.

Callback reference: [JavaScript callbacks](https://docs.mtcaptcha.com/dev-guide-jscallbacks).

MTCaptcha keeps one configuration per page. Use one widget on a page.

## Ref methods

```tsx
import { useRef } from 'react';
import { MTCaptcha, type MTCaptchaHandle } from 'react-mtcaptcha';

const captchaRef = useRef<MTCaptchaHandle>(null);

<MTCaptcha ref={captchaRef} sitekey="YOUR_SITE_KEY" />

captchaRef.current?.getVerifiedToken();
```

| Method | Description |
| --- | --- |
| `setEnableTestMode(testKey?)` | Enables automated test mode with a test key. |
| `getConfiguration()` | Returns a copy of the captcha configuration. Changing the copy has no effect. |
| `getStatus()` | Returns the current captcha state. |
| `getVerifiedToken()` | Returns the current verified token, or `null`. |
| `renderUI()` | Renders the widget again. |
| `resetUI()` | Resets the widget and its state. |
| `remove()` | Removes the widget. Call `renderUI()` to show it again. |
| `showMandatory()` | Shows the mandatory-field message for a custom form check. |

## Callback state

```ts
interface MTCaptchaState {
  element: HTMLElement | null;
  domID: string;
  statusCode: number;
  verifiedToken: string | null;
  isVerified: boolean;
  isVisible: boolean;
  statusDesc: string;
}
```

## customLangText

```ts
const customLangText = {
  en: {
    inputPrompt: 'Enter captcha text',
    verifyFail: 'Verification failed',
    verifySuccess: 'Verified',
  },
};

<MTCaptcha sitekey="YOUR_SITE_KEY" lang="en" customLangText={customLangText} />
```

`MTCaptchaCustomLangEntry` includes `inputPrompt`, `captchaRefresh`, `loading`, `reload`, `verifying`, `verifyFail`, `verifySuccess`, `captchaExpired`, `verifyExpired`, `emptyCaptcha`, `incompleteCaptcha`, `audioPlay`, `audioPlaying`, `continueAudio`, `downloadAudio`, `audioDownloading`, and `connectionError`.

## customStyle

```ts
const customStyle = {
  inputTextColor: '#112233',
  inputBorderColor: { byDefault: '#ccddee', hover: '#88aacc', active: '#336699' },
  buttonIconColor: { refresh: '#336699', verify: '#336699' },
};

<MTCaptcha sitekey="YOUR_SITE_KEY" customStyle={customStyle} />
```

## customAccessibilityText

Accessibility text is set per language code, then under `default` or a named widget state.

```tsx
const customAccessibilityText = {
  en: {
    default: {
      iframeTitle: 'Custom Security Verification Frame',
    },
  },
};

<MTCaptcha
  sitekey="YOUR_SITE_KEY"
  lang="en"
  customAccessibilityText={customAccessibilityText}
/>
```

## customFonts

`defaultFontFamily` applies a font stack such as `serif`, `sans-serif`, or `Arial` across the widget. `fonts` lists files the widget can load. `format` is `woff2`, `woff`, `truetype`, or `opentype`.

```tsx
const customFonts = {
  defaultFontFamily: 'sans-serif',
  fonts: [
    {
      family: 'Inter',
      url: 'https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@5.3.0/latin-wght-normal.woff2',
      format: 'woff2',
    },
  ],
};

<MTCaptcha sitekey="YOUR_SITE_KEY" customFonts={customFonts} />
```

## Example

A login demo lives in [mtcaptcha-react-example](https://github.com/mtcaptcha-public/mtcaptcha-react-example), next to this repository.

```bash
cd ../mtcaptcha-react-example
npm install
```

Copy `.env.example` to `.env`, set `MTCAPTCHA_SITEKEY`, then `npm run dev`.

## Next.js

For Next.js App Router or Pages Router, use [`nextjs-mtcaptcha`](https://github.com/mtcaptcha-public/nextjs-mtcaptcha) instead. It loads scripts through `next/script` and includes Pages Router helpers.

## License

MIT. See [LICENSE](https://github.com/mtcaptcha-public/react-mtcaptcha/blob/main/LICENSE).

## Support

Issues and feature requests: [GitHub issue tracker](https://github.com/mtcaptcha-public/react-mtcaptcha/issues).
