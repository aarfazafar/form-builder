'use client';
import React from 'react';
import Link from 'next/link';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {Loader2} from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';

// Zod schema for validation
const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const LoginForm = (_this) => {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Form submission handler
  const onSubmit = (data) => {
    _this?.loginSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 max-w-md w-full">
        {/* Email Address */}
        <FormField
          control={form.control}
          name="email"
          render={({field}) => (
            <FormItem>
              <FormLabel>Email Address*</FormLabel>
              <FormControl>
                <Input placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Password */}
        <FormField
          control={form.control}
          name="password"
          render={({field}) => (
            <FormItem>
              <FormLabel>Password*</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Submit Button */}
        {_this?.isLoading ? (
          <Button disabled className="w-full text-base-white py-5 bg-primary-700">
            <Loader2 className="animate-spin" />
            Loading...
          </Button>
        ) : (
          <Button
            variant="outline"
            type="submit"
            className="w-full text-base-white py-5 bg-primary-700">
            Sign In
          </Button>
        )}
        {/* Sign Up Link */}
        <p className="text-center text-sm text-gray-medium">
          Don’t have an account?{' '}
          <Link href="/sign-up">
            <span className="text-primary-700 font-semibold cursor-pointer">Sign Up</span>
          </Link>
        </p>
      </form>
    </Form>
  );
};

export default LoginForm;
