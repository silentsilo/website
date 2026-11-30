import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The unlock password, and why a key is safer",
  description:
    "SilentSilo lets you open a silo with a password. What that costs in safety, what breaking one would cost an attacker, and why a security key is in another league.",
};

export default function PasswordRisks() {
  return (
    <main id="main" className="wrap prose">
      <h1>The unlock password, and why a key is safer</h1>
      <p className="lead">
        From desktop 1.7 and the phone apps 1.5, a silo can open with a
        password. It is there for those who want one. We do not recommend
        it. This page says why, in numbers, so you can decide
        with what you keep in the silo in mind.
      </p>

      <h2>In short</h2>
      <ul>
        <li>
          A password is accepted, with the same rights as a key. It opens the
          silo on every device, like the recovery code.
        </li>
        <li>
          It is weaker than a security key, and the difference is not small.
          For anything of high value, use a key.
        </li>
        <li>
          If you choose a password, take the phrase the app suggests, keep
          the recovery code on paper, and unlock day to day with Windows
          Hello, Touch ID or your fingerprint.
        </li>
      </ul>

      <h2>Why a password is weaker</h2>
      <p>
        For the password to open the silo on a new device, a copy of the
        silo&apos;s key, locked with the password, has to sit in your backup
        storage next to your data. Your data stays encrypted. The problem is
        that anyone who gets a copy of that storage can try passwords
        against it on their own computers:
      </p>
      <ul>
        <li>without limit: nothing slows them down after a few wrong tries;</li>
        <li>
          without you knowing: they do not need your device, your account or
          your network, only the copy;
        </li>
        <li>
          for as long as they like: a copy taken today can be attacked years
          from now, with faster hardware.
        </li>
      </ul>
      <p>
        A copy can come from your storage provider, from someone who breaks
        into your storage account, from a leak at the provider, or from
        storage that keeps old versions of what you delete.
      </p>

      <h2>What breaking one would cost</h2>
      <p>
        Two things stand in the way. Each guess is made expensive on purpose:
        SilentSilo runs the password through Argon2id with 256 MiB of memory
        and 3 passes. By our estimate, a gaming graphics card manages a few hundred guesses a second, and the largest data-centre cards a few thousand. And SilentSilo estimates how many guesses a
        password needs, with the zxcvbn method, before it accepts it:
      </p>
      <ul>
        <li>under 10 billion guesses (10<sup>10</sup>): refused;</li>
        <li>
          from 10<sup>10</sup> to 10<sup>14</sup>: accepted only after you confirm a warning;
        </li>
        <li>above 10<sup>14</sup>: accepted.</li>
      </ul>
      <p>
        Here is what that means for an attacker who has a copy. We count 1,000 guesses a second per graphics card and about 2 dollars an hour to rent one; the largest cards are a few times faster and cost more to rent. The times are for trying every
        guess: a password is usually found about halfway, so halve them.
        These are orders of magnitude, not quotes.
      </p>
      <table>
        <thead>
          <tr>
            <th>Guesses needed</th>
            <th>One graphics card</th>
            <th>1,000 graphics cards</th>
            <th>Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10<sup>10</sup> (the floor)</td>
            <td>about 4 months</td>
            <td>about 3 hours</td>
            <td>about $5,500</td>
          </tr>
          <tr>
            <td>10<sup>12</sup></td>
            <td>about 32 years</td>
            <td>about 12 days</td>
            <td>about $550,000</td>
          </tr>
          <tr>
            <td>10<sup>14</sup> (no warning)</td>
            <td>about 3,200 years</td>
            <td>about 3 years</td>
            <td>about $55 million</td>
          </tr>
          <tr>
            <td>10<sup>16</sup></td>
            <td>about 320,000 years</td>
            <td>about 320 years</td>
            <td>about $5.5 billion</td>
          </tr>
        </tbody>
      </table>
      <p>
        The floor is there for leaks of many silos at once: an attacker who
        holds thousands of copies breaks the cheap ones first, and at a few
        thousand dollars each most of them stop being worth it. It does not
        stop someone
        who wants your silo in particular and has the money. The estimate
        is an estimate: a phrase of three words from a known list can read
        as strong while needing about 5 × 10<sup>11</sup> guesses, between
        the first two rows. That is why
        the app never suggests fewer than four words.
      </p>

      <h2>Why a key is in another league</h2>
      <ul>
        <li>
          The secret never leaves the key. What sits in your storage cannot be
          opened without the key itself, so a copy of the storage gives an
          attacker nothing to guess.
        </li>
        <li>
          A security key is built so its secret cannot be read out of it. A password can be read over your
          shoulder, captured by malware or typed into the wrong site. A key
          has to be in someone&apos;s hand.
        </li>
        <li>
          A keylogger that catches the password cannot use it to change your keys. On a computer with a key, SilentSilo asks for the key, not the password, before adding or removing a key, changing the password or the recovery code, adding a backup copy or exporting, even in a session the password opened.
        </li>
      </ul>
      <p>
        Windows Hello, Touch ID and a phone over the QR code share most of
        this. A phone&apos;s passkey is copied to the other devices of the
        account it belongs to. See{" "}
        <Link href="/tutorials/unlock-without-a-key/">
          Unlock without a security key
        </Link>
        .
      </p>

      <h2>Whoever learns your password can do what you can</h2>
      <p>
        The password has the same rights as a key. Someone who learns it and
        can reach your storage can open the silo, add a key of their own,
        change or remove the password, and replace the recovery code. SilentSilo writes
        each of these changes to the silo&apos;s activity log, which is on
        unless you turned it off, and the
        desktop app tells you when the password was changed or removed on
        another device. The activity log is where you look if you have a
        doubt.
      </p>

      <h2>If you choose a password</h2>
      <ul>
        <li>
          Take the phrase the app suggests: four random words, easy to type
          and well above the warning. Keep it written down until you know it.
        </li>
        <li>
          Keep the recovery code on paper, away from the password. It is
          required on a silo with a password: it is the way back if the
          password is forgotten.
        </li>
        <li>
          Unlock day to day with Windows Hello, Touch ID, your fingerprint or
          Face ID, so the password is typed rarely.
        </li>
        <li>
          Update SilentSilo on every device first. An older version cannot
          use the password.
        </li>
        <li>
          If you think someone knows it, changing it may not be enough: if
          your storage keeps old versions, or someone already copied it, the
          old password still opens the silo&apos;s key. Replace the
          silo&apos;s encryption key, under Settings, Advanced. That protects
          what you add after; what they could read until then, they could
          already copy.
        </li>
      </ul>

      <h2>What does not protect you</h2>
      <p>
        After five wrong passwords, every try after that waits: 30 seconds, then a minute, then five minutes. That only stops someone sitting at your device. It does
        nothing against an attacker with a copy of your storage, who never
        uses the app. The defences that count are the floor and the cost of
        each guess described above.
      </p>

      <p>
        The full specification is in{" "}
        <a href="https://github.com/silentsilo/core/blob/main/docs/CRYPTO.md">
          docs/CRYPTO.md
        </a>
        . See also <Link href="/security/">Security</Link>.
      </p>
    </main>
  );
}
