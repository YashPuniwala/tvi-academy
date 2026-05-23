import { useState } from "react";
import * as Checkbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import AuthLayout from "./AuthLayout";
import Logo from "../../components/common/Logo";
import Button from "../../components/common/Button";
import { textInput } from "../../utils/formUtils";

export default function Signup() {
  const [pw, setPw] = useState("");
  const strength = Math.min(100, pw.length * 12);
  return (
    <AuthLayout
      flip
      visual={
        <>
          <h1 className="font-syne text-5xl font-extrabold leading-tight text-white">
            Your journey into AI-native marketing starts here.
          </h1>
          <div className="mt-8 space-y-4">
            {[
              "Learn inside a real agency",
              "Work on live client accounts",
              "Graduate with a real portfolio",
            ].map((s) => (
              <p key={s} className="flex gap-3 text-zinc-200">
                <span className="rounded-full bg-yellow-300 p-1 text-black">
                  <Check size={14} />
                </span>
                {s}
              </p>
            ))}
          </div>
          <div className="mt-10 flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-12 w-12 rounded-full border-2 border-black bg-zinc-200"
              />
            ))}
          </div>
        </>
      }
    >
      <div className="w-full max-w-md">
        <Logo className="scale-75 origin-left" />
        <h1 className="mt-8 font-syne text-4xl font-bold text-white">
          Create Your Account
        </h1>
        <div className="mt-6 space-y-4">
          <input className={textInput()} placeholder="Full Name" />
          <input className={textInput()} placeholder="Email" />
          <input className={textInput()} placeholder="Phone Number" />
          <input
            className={textInput()}
            placeholder="Password"
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
          <div className="h-2 rounded-full bg-zinc-800">
            <div
              className={`h-full rounded-full ${strength < 35 ? "bg-red-500" : strength < 75 ? "bg-yellow-300" : "bg-green-500"}`}
              style={{ width: `${strength}%` }}
            />
          </div>
          <input
            className={textInput()}
            placeholder="Confirm Password"
            type="password"
          />
          <label className="flex gap-3 text-sm text-zinc-300">
            <Checkbox.Root className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-zinc-600 data-[state=checked]:border-green-500 data-[state=checked]:bg-green-500">
              <Checkbox.Indicator>
                <Check size={14} className="text-black" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            I agree to the terms and conditions.
          </label>
          <Button className="w-full">Create Account</Button>
        </div>
      </div>
    </AuthLayout>
  );
}
