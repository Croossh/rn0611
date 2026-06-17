import type { ReactNode } from 'react';
import { Modal, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';

type ChildrenProps = {
  children: ReactNode;
};

type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
type ButtonVariant = 'primary' | 'dark' | 'surface' | 'ghost';
type CardVariant = 'surface' | 'highlight' | 'muted';
type CardPadding = 'none' | 'sm' | 'md' | 'lg';

type ButtonProps = ChildrenProps & {
  className?: string;
  onPress?: () => void;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

type IconButtonProps = {
  accessibilityLabel: string;
  children: ReactNode;
  onPress?: () => void;
  size?: Extract<ButtonSize, 'md' | 'lg'>;
  variant?: Extract<ButtonVariant, 'dark' | 'surface' | 'ghost'>;
};

type FloatingActionButtonProps = {
  accessibilityLabel: string;
  children: ReactNode;
  onPress: () => void;
};

type CardProps = ChildrenProps & {
  className?: string;
  padding?: CardPadding;
  variant?: CardVariant;
};

type TextFieldProps = {
  defaultValue?: string;
  label: string;
  multiline?: boolean;
  placeholder: string;
};

type TabButtonProps = ChildrenProps & {
  accessibilityLabel?: string;
  active?: boolean;
  onPress: () => void;
};

type AppTextProps = ChildrenProps & {
  className?: string;
};

type SideSheetProps = ChildrenProps & {
  onClose: () => void;
  title: string;
  visible: boolean;
};

const buttonSizeClass: Record<ButtonSize, string> = {
  sm: 'h-9 px-3',
  md: 'h-[42px] px-[18px]',
  lg: 'h-[52px] px-5',
  icon: 'h-[42px] w-[42px]',
};

const buttonVariantClass: Record<ButtonVariant, string> = {
  primary: 'bg-app-primary',
  dark: 'bg-app-text',
  surface: 'bg-white',
  ghost: 'bg-transparent',
};

const buttonTextClass: Record<ButtonVariant, string> = {
  primary: 'text-white',
  dark: 'text-white',
  surface: 'text-app-text',
  ghost: 'text-app-text',
};

const cardVariantClass: Record<CardVariant, string> = {
  surface: 'bg-white',
  highlight: 'bg-app-highlight',
  muted: 'bg-app-tab',
};

const cardPaddingClass: Record<CardPadding, string> = {
  none: '',
  sm: 'p-3.5',
  md: 'p-[18px]',
  lg: 'p-5',
};

export function Screen({ children }: ChildrenProps) {
  return (
    <View className="mx-auto min-h-full w-full max-w-[430px] flex-1 px-1.5 pt-14">{children}</View>
  );
}

export function AppText({ children, className = '' }: AppTextProps) {
  return <Text className={className}>{children}</Text>;
}

export function SectionTitle({ children }: ChildrenProps) {
  return <Text className="mb-3.5 text-xl font-black text-app-text">{children}</Text>;
}

export function Card({ children, className = '', padding = 'md', variant = 'surface' }: CardProps) {
  return (
    <View
      className={`w-full rounded-lg ${cardVariantClass[variant]} ${cardPaddingClass[padding]} ${className}`}
    >
      {children}
    </View>
  );
}

export function Button({
  children,
  className = '',
  onPress,
  size = 'lg',
  variant = 'primary',
}: ButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      className={`items-center justify-center rounded-lg ${buttonSizeClass[size]} ${buttonVariantClass[variant]} ${className}`}
      onPress={onPress}
    >
      <Text className={`text-base font-black ${buttonTextClass[variant]}`}>{children}</Text>
    </TouchableOpacity>
  );
}

export function IconButton({
  accessibilityLabel,
  children,
  onPress,
  size = 'md',
  variant = 'dark',
}: IconButtonProps) {
  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel}
      activeOpacity={0.82}
      className={`items-center justify-center rounded-lg ${buttonSizeClass[size]} ${buttonVariantClass[variant]}`}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}

export function FloatingActionButton({
  accessibilityLabel,
  children,
  onPress,
}: FloatingActionButtonProps) {
  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel}
      activeOpacity={0.86}
      className="absolute bottom-6 right-5 h-14 w-14 items-center justify-center rounded-full bg-app-primary shadow-lg"
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}

export function TabButton({ accessibilityLabel, active, children, onPress }: TabButtonProps) {
  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel}
      activeOpacity={0.8}
      className={`h-[42px] min-w-0 flex-1 basis-0 items-center justify-center rounded-md ${
        active ? 'bg-white' : ''
      }`}
      onPress={onPress}
    >
      <Text
        className={`text-[13px] font-extrabold ${active ? 'text-app-text' : 'text-app-muted'}`}
        numberOfLines={1}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
}

export function TextField({ defaultValue, label, placeholder, multiline }: TextFieldProps) {
  return (
    <View className="mb-4 w-full">
      <Text className="mb-2 text-sm font-extrabold text-app-textSecondary">{label}</Text>
      <TextInput
        className={`w-full rounded-lg border border-app-border bg-app-input px-3.5 text-base text-app-text ${
          multiline ? 'min-h-24 pt-[13px]' : 'h-12'
        }`}
        defaultValue={defaultValue}
        multiline={multiline}
        placeholder={placeholder}
        placeholderTextColor="#9AA3AF"
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );
}

export function SideSheet({ children, onClose, title, visible }: SideSheetProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View className="flex-1 flex-row justify-end bg-black/35">
        <Pressable className="flex-1" onPress={onClose} />
        <View className="h-full w-[78%] max-w-[320px] bg-white px-5 pb-8 pt-12">
          <View className="mb-6 flex-row items-center justify-between">
            <Text className="text-xl font-black text-app-text">{title}</Text>
            <TouchableOpacity
              accessibilityLabel="메뉴 닫기"
              className="h-9 w-9 items-center justify-center rounded-lg bg-app-tab"
              onPress={onClose}
            >
              <Text className="text-lg font-black text-app-text">×</Text>
            </TouchableOpacity>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}
