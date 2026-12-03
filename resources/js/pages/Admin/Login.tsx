import { Form, Head } from '@inertiajs/react';

import logo from '../../../images/pli/logo.png';
import { SubmitButton, TextField } from '../../components/admin/ContentFields';

export default function Login() {
    return (
        <div className="flex min-h-svh items-center justify-center bg-mist px-5 py-10 text-navy">
            <Head title="Sign in · Admin" />
            <div className="flex w-full max-w-[400px] flex-col gap-8 rounded-[20px] bg-white p-8 shadow-[0_1px_2px_rgba(7,31,64,.06),0_12px_32px_rgba(7,31,64,.08)] sm:p-10">
                <div className="flex flex-col gap-5">
                    <img src={logo} alt="PLI" className="h-10 w-auto self-start" />
                    <div>
                        <h1 className="m-0 text-[28px] leading-tight font-semibold tracking-[-0.03em]">Sign in</h1>
                        <p className="mt-1 mb-0 text-[15px] text-slate">Edit the content of the PLI website.</p>
                    </div>
                </div>
                <Form action="/admin/login" method="post" resetOnError={['password']} className="flex flex-col gap-5">
                    {({ errors, processing }) => (
                        <>
                            <TextField name="email" label="Email" type="email" required error={errors.email} />
                            <TextField
                                name="password"
                                label="Password"
                                type="password"
                                required
                                error={errors.password}
                            />
                            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate">
                                <input type="checkbox" name="remember" value="1" className="size-4 accent-orange" />
                                Keep me signed in
                            </label>
                            <SubmitButton processing={processing}>Sign in</SubmitButton>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}
