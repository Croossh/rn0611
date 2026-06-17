import { format, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ArrowLeft, Clock, FileText, MapPin, Users } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { Button, Card, IconButton, TextField } from '../../../shared/components/ui';

type CreateScheduleScreenProps = {
  onBack: () => void;
  selectedDateISO: string;
};

type SectionHeaderProps = {
  icon: import('react').ReactNode;
  title: string;
};

function SectionHeader({ icon, title }: SectionHeaderProps) {
  return (
    <View className="mb-3 flex-row items-center">
      <View className="mr-2 h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3FF]">
        {icon}
      </View>
      <Text className="text-base font-black text-app-text">{title}</Text>
    </View>
  );
}

export function CreateScheduleScreen({ onBack, selectedDateISO }: CreateScheduleScreenProps) {
  const selectedDate = parseISO(selectedDateISO);

  return (
    <SafeAreaView className="min-h-screen w-full flex-1 items-center bg-app-background">
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        className="w-full max-w-[430px] flex-1 px-2 pt-12"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="mb-4 flex-row items-center justify-between px-1">
          <View className="flex-row items-center">
            <IconButton accessibilityLabel="일정 작성 닫기" variant="ghost" onPress={onBack}>
              <ArrowLeft color="#101828" size={24} strokeWidth={2.5} />
            </IconButton>
            <View className="ml-2">
              <Text className="text-[24px] font-black leading-[30px] text-app-text">새 일정</Text>
              <Text className="mt-0.5 text-sm font-bold text-app-muted">
                {format(selectedDate, 'yyyy년 M월 d일 EEEE', { locale: ko })}
              </Text>
            </View>
          </View>
          <Button size="sm" variant="surface" onPress={onBack}>
            취소
          </Button>
        </View>

        <ScrollView
          className="w-full"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-28"
        >
          <Card className="mb-3 border border-app-border" padding="md">
            <SectionHeader icon={<FileText color="#2F80ED" size={18} />} title="기본 정보" />
            <TextField label="일정 이름" placeholder="예: 주간 회의, 교육, 개인 일정" />
            <TextField label="공유 그룹" placeholder="공유할 그룹을 선택하세요" />
            <TextField
              defaultValue={format(selectedDate, 'yyyy.MM.dd')}
              label="날짜"
              placeholder="날짜 선택"
            />
          </Card>

          <Card className="mb-3 border border-app-border" padding="md">
            <SectionHeader icon={<Clock color="#2F80ED" size={18} />} title="시간" />
            <View className="flex-row gap-2">
              <View className="min-w-0 flex-1">
                <TextField label="시작" placeholder="09:00" />
              </View>
              <View className="min-w-0 flex-1">
                <TextField label="종료" placeholder="18:00" />
              </View>
            </View>
            <View className="rounded-lg bg-app-input px-3 py-3">
              <Text className="text-xs font-extrabold text-app-muted">
                근무 입력은 나중에 정의값과 연결 예정
              </Text>
            </View>
          </Card>

          <Card className="mb-3 border border-app-border" padding="md">
            <SectionHeader icon={<MapPin color="#2F80ED" size={18} />} title="장소" />
            <TextField label="장소" placeholder="예: 3층 회의실, 재택, 현장" />
          </Card>

          <Card className="mb-4 border border-app-border" padding="md">
            <SectionHeader icon={<Users color="#2F80ED" size={18} />} title="참석자와 메모" />
            <TextField label="참석자" placeholder="초대할 사람 또는 그룹" />
            <TextField label="메모" placeholder="준비물이나 설명을 적어주세요" multiline />
          </Card>
        </ScrollView>

        <View className="absolute bottom-0 left-0 right-0 border-t border-app-border bg-app-background px-2 pb-5 pt-3">
          <View className="flex-row gap-2">
            <View className="min-w-0 flex-1">
              <Button size="lg" variant="surface" onPress={onBack}>
                닫기
              </Button>
            </View>
            <View className="min-w-0 flex-[1.4]">
              <Button size="lg" variant="primary">
                일정 저장
              </Button>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
