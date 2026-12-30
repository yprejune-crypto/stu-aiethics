const driveFiles = {
  "pledgePlan": "https://drive.google.com/file/d/1npB0lYdzs_rACRDBJHDC8ncabRWlJUJh/view",
  "stories": "https://drive.google.com/file/d/1EqOaijgbPJZfEm8y0cX9AJ5c6vL60Y3o/view",
  "film": "https://drive.google.com/file/d/1v-SXWTG6h7_QLLoyi4GeE2sivtVhNpxS/view",
  "values": "https://drive.google.com/file/d/1F1jhRWXXhmWJ-Dhb7FVxzTgbyMKw8Fct/view",
  "pledgeSlides": "https://docs.google.com/presentation/d/1MaRMRqFkdsDleqDET_ONA4t3cEs42hL2/edit",
  "workbook": "https://drive.google.com/file/d/1AgKpyy7EVEeBx6Lw9GmWUYT9DQOMeoLw/view",
  "certificate": "https://drive.google.com/file/d/1WjDEpHEj9TkrVUWXVhcG-J2lHBAJZjo3/view",
  "courtPlan": "https://drive.google.com/file/d/1b3IKGvnu1gx-2KO6I0jhYy0ZDEb6VhXh/view",
  "courtSlides": "https://docs.google.com/presentation/d/1tDXXOOuieGGhfmDZHIyPHZjWCJU7SH7P/edit",
  "scroll": "https://drive.google.com/file/d/1vu2EOvpEZznVexohrMQFrnf59QJNR_sZ/view",
  "cards": "https://drive.google.com/file/d/1OQ7jS8JD1ln0JF_VfSId-DNTZ3iCnzfB/view",
  "plan": "https://drive.google.com/file/d/1PLhvukH2XR6hTZlXZK190fA2CWoRy3Uf/view",
  "slides": "https://docs.google.com/presentation/d/1MGOSyM_4QXncfW1MYOdknQeomhdWzEpv/edit",
  "book": "https://drive.google.com/file/d/1iHFhcBRYuA9V12-qCkuxmOLYDMdkepMS/view",
  "cue": "https://drive.google.com/file/d/1BBXPR5xhwLoypeqgl38HQFCGzLDjnmxM/view",
  "panel": "https://drive.google.com/file/d/1d8VWLtvatzTLtKiBOVrhNAJBk0JD_mFU/view",
  "panelHow": "https://drive.google.com/file/d/1BBAIUm3D9cFG2vji_uE_IfFotDQW6loe/view"
};
const driveFolders = {
  "all": "https://drive.google.com/drive/folders/1lm9BDp4eA1tR6GG7wRM_CG9FFjnb0rYX?usp=sharing",
  "second": "https://drive.google.com/drive/folders/1VgJg4ts5aso0EPz5LQCK10A3VEOjbMWc",
  "question": "https://drive.google.com/drive/folders/1ENN70MidZo3lpy_I6qUYI0B6sBeXZevS",
  "trial": "https://drive.google.com/drive/folders/1ptQAA9rJ-29s29K_8uBClgQmZqz2Uiwk",
  "pledge": "https://drive.google.com/drive/folders/1th9D13XQeMIzA4d8imtENl824YnN9Gzm",
  "common": "https://drive.google.com/drive/folders/1358q_VQWt2w6doswzYwxNBAlBrfN1wqW"
};

;
const teachingNotes=["2차시 1분. 서당 문을 열며 모둠별로 자리를 잡고 배움첩 1쪽을 펴게 합니다. 다음 화면에서 오늘의 제목을 함께 읽습니다. 교사용 33번 슬라이드는 수업 중 자동으로 건너뜁니다. 편집 화면에서 배움첩과 질문패 링크, 준비물, 시간 배분을 확인하세요.", "2차시 도입. ‘천 년 뒤의 질문’을 함께 읽고 “천 년 뒤 누군가가 여러분이 쓴 한 문장만 발견한다면, 여러분을 얼마나 알 수 있을까요?”라고 물어보세요. 이 화면은 1번의 도입 시간에 포함됩니다.", "2차시 1분. 한 줄을 소리 내어 읽습니다. 이 친구가 어떤 이유로 물었을지 한두 명의 생각을 들어 보세요. “우리가 읽은 말과 상상한 부분은 각각 무엇인가요?”라고 묻습니다. 친구의 사정은 아직 알려 주지 않습니다.", "2차시 도입. ‘질문 탐험’은 3번 마음 열기에서 이어집니다. 인간이 사라진 뒤 질문 기록만 발견한 로봇들의 이야기를 읽는다고 안내합니다.", "2차시 도입. 2차시에는 왼쪽 두 활동, 3차시에는 오른쪽 두 활동을 합니다. 두 차시의 흐름만 짚고 탐구 질문으로 넘어갑니다. 오늘의 활동 산출물은 천 년 뒤 로봇에게 남길 모둠의 질문 한 문장입니다.", "2차시 1분. 두 차시를 이어 주는 질문을 다 같이 읽습니다. “AI에게 묻는 질문에도 나의 생각이 담길 수 있을까?”라고 덧붙여 보세요. 지금은 생각을 한두 마디만 듣고 넘어갑니다. 마지막에 다시 처음 생각과 비교합니다.", "2차시 2분. 책을 준비했다면 에피소드 7에서 기록을 발견한 부분을 찾게 합니다. 책이 없으면 화면을 조용히 읽은 뒤 한 사람이 해설처럼 읽습니다. “그 친구가 AI에게 물은 뒤 무엇을 했는지도 알 수 있나요?”라고 묻습니다. 칠판에 ‘기록에서 알 수 있는 것’과 ‘짐작한 것’을 나누어 적으세요. 회장 선거 공약은 배움첩에서 가져온 수업용 예입니다. 학생에게 실제 AI 대화 기록을 공개하도록 요구하지 않습니다.", "2차시 2분. 분석 AI의 목소리로 단호하게 읽어 주세요. 동의는 ○, 보류는 △, 반대는 ×로 손으로 표시하고 짝과 이유를 나누게 합니다. “질문이 수천 개나 있다는데 왜 부족하다고 생각하나요?” 또는 “이 친구가 답을 그대로 썼다는 기록도 있었나요?”라고 되물어 보세요. 첫 판단은 지우지 않고 남겨 둡니다.", "2차시 3분. 배움첩의 그림을 보며 세 원칙에서 계속 나오는 낱말을 찾아봅니다. “인간이 없다면 무엇을 지켜야 할지 로봇은 어떻게 알까요?” 아시모프가 소설을 위해 만든 설정입니다. 오늘날 모든 AI에 실제로 입력된 규칙이라고 오해하지 않도록 이야기 속 원칙과 구별하세요. 교재에는 로봇이 인간인 척 속이는 일과 인류 전체를 보호하는 일에 관한 원칙이 추가됩니다. 이어질 회의의 쟁점은 이 원칙들을 계속 지킬 것인가입니다.", "2차시 3분. 해설, 의장 AI, 유지파, 반대파, 분석 AI 순으로 역할을 정합니다. 4명일 때에는 해설과 의장을 겸하고 6명일 때에는 첫 장면과 끝 장면의 해설을 나눕니다. 다음 세 화면이 짧은 역할극 대본입니다. 모둠마다 동시에 읽거나, 한 모둠이 시연하고 나머지는 근거를 찾으며 듣습니다. 장면 끝의 질문에서 잠시 멈춰 주세요.", "2차시 4분. 해설이 읽기 시작하면 배역 순서대로 읽습니다. 역할이 없는 학생은 유지파가 내세운 두 단서를 찾습니다. 말을 멈추고 “어떤 사실까지는 믿을 수 있나요? 인간이 직접 로봇을 만든 장면을 본 셈일까요?”라고 물어보세요. 예상 반응은 “인간이라는 낱말은 있었어요. 누가 로봇을 만들었는지 알려면 만든 기록도 필요해요.”입니다.", "2차시 4분. 이 장면에서는 반대파가 이유를 댄 뒤 한 번 더 이유를 물어보는 유지파의 대사에 힘을 줘 읽습니다. “오랜 시간이 흘렀다는 말과 실제로 어떤 일이 일어났는지를 보여 주는 말은 어떻게 다를까요?”라고 묻습니다. 학생이 과학적 기원 자체에 관심을 보이면 “이 이야기에서 반대파가 보여 준 증거만 놓고 살펴볼까요?”라고 돌아옵니다.", "2차시 4분. 앞에서 만난 한 줄이 다시 나오면 잠시 기다립니다. 분석 AI가 결론을 내리고 해설이 마지막 문장을 읽습니다. “질문을 올리기 전에 그 사람이 고민한 일도 기록에 있을까요? 답을 읽은 뒤 무엇을 했는지는요?” 두 시점을 나누어 생각하게 합니다. 의장과 분석 AI가 내린 결론을 실제 사실로 받아들이지 않도록 “로봇들이 그렇게 판단했군요.”라고 마무리합니다.", "2차시 6분. 첫 2분은 혼자 배움첩 1쪽의 세 칸을 채웁니다. 이어 짝이 고른 기호와 비교하고 이유를 나눕니다. “근거가 참이라고 해도 결론까지 말할 수 있을까?”라고 물어주세요. 보기의 용어보다 이유를 자기 말로 설명하는 데 시간을 씁니다. 유지파를 두고 “원칙과 낱말도 단서가 돼요.”라고 말하면 인정한 뒤, 누가 만들었는지 확인할 자료까지 찾도록 돕습니다.", "2차시 5분. 학생이 자기 말로 설명한 다음에 배움첩의 용어와 연결합니다. 용어를 암기하게 하지 않습니다. 예를 들어 “수천 개면 충분히 많은데요?”라고 하면 “전부 질문만 남아 있고 그 뒤의 행동은 하나도 없다면 어떨까?”라고 묻습니다. 배움첩에서 제시한 연결은 유지파 ㉡, 반대파 ㉢, 분석 AI와 의장 ㉠입니다. 다른 답에도 설득력 있는 근거가 있으면 함께 살펴봅니다.", "2차시 4분. 짝에게 추가로 확인할 대상과 이유를 말합니다. “당사자에게 이유를 묻겠습니다.”, “인간이 남긴 일기와 그림도 보겠습니다.” 같은 다양한 대답을 받습니다. 한두 학생에게 “그 단서를 얻으면 생각이 어떻게 달라질까요?”라고 묻습니다. 다음 시간에 쓸 질문 하나를 칠판에 남깁니다. 여기까지 40분입니다. 이어서 수업한다면 인간석으로 쓸 의자를 준비하고 눈을 잠시 쉬게 합니다.", "3차시 1분. 지난 시간 칠판에 남긴 질문을 다시 읽습니다. “우리가 만나고 싶었던 사람이 마침 여기 왔네요.”라며 인간석 의자를 가리켜 주세요. 지난 시간의 문장을 그대로 보여 줍니다. “AI가 추천한 공약을 그대로 썼을까?”처럼 기록만으로 확인하기 어려운 물음을 꺼내게 합니다.", "3차시 2분. 핫시팅은 인물의 자리에 앉아서 그 인물의 관점으로 답하는 역할 토의입니다. 그림을 왼쪽 위부터 읽고 첫 인간석과 의장단을 정합니다. 인간석 한 명을 뺀 나머지는 모두 AI 의장단입니다. 의장단은 질문을 읽고, 한 번 더 물은 뒤 답을 기록합니다. 한 차례가 끝나면 자리를 바꿉니다. 정자관은 선택 소품입니다. 평소 쓰는 의자에 ‘인간석’이라고 써 붙이면 충분합니다. 친구가 꾸며 낸 사정을 실제 경험처럼 캐묻지 않도록 약속합니다.", "3차시 2분. 교사가 의장단을, 학생 한 명이 인간석을 맡아 시연합니다. 질문패 6번에 담긴 질문을 읽고 학생이 예시 답변을 읽도록 합니다. 이어질 말을 바로 보여 주지 말고 기다립니다. “누구를 위해 의견함을 놓고 싶어 했나요?”, “의견함을 놓기로 벌써 정했나요?”처럼 서로 다른 물음을 받으세요. 의견함은 이 친구가 들었을 법한 제안을 상상한 수업용 예시입니다.", "3차시 1분. 의장단의 추가 질문까지 들려준 다음 직접 판단한 부분을 찾습니다. “아직요.”에서 잠시 멈췄다가 그 이유를 읽습니다. 예상 반응은 “의견함은 AI가 제안했지만 친구들이 편할지 직접 확인하겠다고 했어요.”입니다. 반대로 아직 실행하지 않았으니 더 들어 보자는 의견도 가능합니다. 배움첩 말틀은 도움이 필요할 때 사용하고 학생의 자연스러운 표현을 허용합니다.", "3차시 2분. 방금 들은 시범 문답을 함께 판정합니다. 손으로 동시에 표시한 뒤 어떤 말을 근거로 삼았는지 묻습니다. 학생의 인격이나 말솜씨를 평가하는 시간이 아님을 안내합니다. ×도 “이 답에서 찾은 근거가 부족하다”는 뜻으로 한정합니다. 이해하기 어려운 대답에는 일단 △를 들고 한 번 더 들어 봅니다. 판정이 달라도 인용한 말과 설명이 이어지는지 살펴봅니다.", "3차시 4분. 첫 두 차례를 진행합니다. 한 차례에 약 2분씩 씁니다. 인쇄물이 없으면 화면에 있는 네 질문 중 서로 다른 두 개를 고릅니다. 한 사람이 질문을 읽고 다른 한 사람은 대답을 들은 다음 “그 뒤에 네가 직접 한 일은 무엇이니?”라고 묻습니다. 각자 배움첩에 한 줄을 적고 판정합니다. 두 번째로 인간석을 맡을 학생이 준비되면 역할을 바꿉니다. 인쇄한 질문패가 있으면 여덟 장 중 자유롭게 뽑아도 됩니다.", "3차시 4분. 새로 두 명이 인간석을 맡아 세 번째와 네 번째 문답을 진행합니다. 시범으로 쓴 6번을 다시 고르면 예시와 다른 사정을 상상하게 합니다. 다섯째, 여섯째 학생은 첫 질문과 추가 질문을 각각 맡거나 마지막 판정에서 근거를 발표합니다. 모두 인간석을 원하면 한 자리에 두 사람이 함께 앉아 까닭과 결정을 나누어 답할 수 있습니다. 남은 시간이 있으면 배움첩 2쪽 ❸에 의장단이 새로 만든 질문을 적어 봅니다.", "3차시 4분. 모둠원마다 근거 한 가지를 돌아가며 말한 뒤 모둠의 판정을 기록합니다. 합의가 어려우면 어느 대목에서 생각이 갈리는지 까닭과 함께 남깁니다. 예를 들어 “인간은 친구에게 직접 묻겠다고 했어요. AI의 제안을 그대로 따를지 스스로 판단한 거예요.”처럼 말과 판단의 연결을 짚습니다. “우리가 들은 네 명의 말로 모든 인간을 설명할 수 있을까?”를 덧붙여 일부 기록으로 전체를 단정한 처음의 문제로 돌아갑니다.", "3차시 1분. 문답을 마친 뒤 잠시 조용히 읽게 합니다. “이제 로봇에게 들려줄 우리 이야기를 질문 하나에 담아 봅시다.” 질문이 짧아서 생각이 없는 것처럼 보였던 처음 장면을 떠올립니다. 짧은 말 뒤에도 고민이 있을 수 있음을 인정하고 그 고민을 드러낼 방법을 찾습니다.", "3차시 2분. 배움첩 3쪽 위의 세 추를 차례로 가리킵니다. “공약을 정하는 친구에게 공정함이 중요하다면 누구의 이야기를 더 들어야 할까요?” 가치는 정직, 책임, 공정, 존중처럼 아이들이 이미 쓰는 말로 풀어 봅니다. 한 단어가 꼭 들어가야 한다고 안내할 필요는 없습니다. 질문의 길이나 표현 기술로 점수를 매기지 않습니다. 세 가지 추는 친구에게 무엇을 더 듣고 싶은지 알려 주는 기준입니다.", "3차시 2분. 첫 질문과 다시 쓴 질문은 같은 친구의 고민에서 나왔습니다. 두 문장을 한 명씩 소리 내어 읽고, 나중에야 알 수 있었던 점을 짚습니다. 생각의 추는 의견을 내기 어려운 친구에 대한 고민, 윤리의 추는 공정한 참여, 스스로의 추는 학급 친구들의 실제 바람을 확인할 방법입니다. “첫 질문에도 같은 마음이 숨어 있었을까요?”라고 꼭 물어보세요. 배움첩의 ‘가벼운 질문’과 ‘무거운 질문’은 글자 수가 아니라 기록에 고민이 얼마나 드러났는지로 설명합니다.", "3차시 4분. 짧게 혼자 쓰는 시간을 줍니다. 말틀은 선택입니다. 친구의 이름이나 개인적인 사연은 쓰지 않아도 됩니다. 시작이 어려운 학생에게는 “어떤 일은 AI에게 도움을 받아도 괜찮을까? 어디에서 네가 직접 결정해야 할까?”라고 차례로 묻습니다. 예를 들어 “AI가 골라 준 말 중에서 어떤 표현을 내 말로 바꿔야 친구에게 미안한 마음이 전해질까?”와 같이 고민과 판단을 연결할 수 있습니다.", "3차시 6분. 모둠원 전원이 자기 질문을 읽습니다. 읽는 동안 끼어들지 않고 질문마다 어떤 고민이 들리는지 한마디씩 돌려줍니다. 배움첩 ❷에는 세 줄이 있으니 4명 모둠에서는 내 질문을 뺀 세 사람의 질문을 적습니다. 5~6명 모둠은 모든 질문을 들은 뒤 함께 더 이야기하고 싶은 세 가지를 적습니다. 남긴 질문 가운데 모둠의 고민을 잘 담을 수 있는 질문을 골라 한 줄로 다듬습니다. 표시 개수가 많다는 이유로 바로 결정하지 않도록 합니다.", "3차시 3분. 모두 ❸에 모둠 질문을 적은 뒤 대표가 천 년 뒤 로봇을 향해 읽는 느낌으로 발표합니다. 모둠이 많으면 질문만 20초 안에 읽습니다. 듣는 모둠은 질문에 담긴 고민이나 가치를 하나 찾아 돌려줍니다. 발표를 어려워하는 학생은 벗과 함께 읽어도 좋습니다. 활동 산출물은 천 년 뒤 로봇에게 남길 모둠의 질문 한 문장입니다. 칠판에 모아 두면 다음 시간의 선언문을 만들 때 다시 볼 수 있습니다.", "3차시 1분. 처음의 질문을 다시 읽고 배움첩의 마지막 문장을 각자 완성합니다. 생각이 달라지지 않은 학생에게도 그 생각을 더 분명하게 만든 근거를 묻습니다. 예상 반응은 “다른 사람의 사정을 다시 묻는 것”, “도움을 받아도 결정은 스스로 하는 것” 등입니다. 먼저 예시를 제시하지 말고 학생 한두 명의 문장을 들어 주세요. 모둠의 질문을 보관합니다. 다음 차시로 이어 갈 때에는 “그 마음을 지키려면 우리는 AI를 쓸 때 어떤 약속을 하면 좋을까요?”라고 예고합니다.", "3차시 1분. 모둠이 쓴 질문을 한 번 더 보고 마지막 문장을 함께 외칩니다. “AI가 답해도, 판단은 내가!” 다음 시간에 활용할 수 있도록 모둠별 질문과 배움첩을 잘 보관합니다.", "배움첩은 학생 한 명당 단면 3장, 질문패는 모둠당 8개를 준비합니다. 도서가 있으면 에피소드 7을 미리 읽고, 수업에서는 로봇들이 인간을 판단하는 대목을 다시 읽습니다. 밑줄 친 자료명은 편집 화면에서 Ctrl 키를 누른 채 클릭하면 열립니다. 필요하면 11~13번 대본을 한 장에 모아 인쇄해 모둠에 한 부씩 나눠 주세요. 학급에 책이나 인쇄물이 없어도 화면과 공책만으로 수업할 수 있습니다. 학생용 AI 계정과 기기는 필요 없습니다. 4명은 해설과 의장을 겸하고 6명은 해설을 나눕니다. 말하기가 부담스러운 학생은 기록이나 질문 읽기부터 맡습니다. 인간석은 이름표나 붙임쪽지로 표시합니다. 도서 대신 익숙한 뉴스나 생활 사례를 쓸 때에는 남은 기록과 당사자의 설명을 나누어 제시하고, 대본과 배움첩의 주장도 함께 바꿉니다."];
;
const lessons=[
 {id:'opening',num:'1차시',phase:'첫 질문 나누기',title:'인간다움을 묻다',tag:'책·기사·영상',
  intro:'책이나 기사를 읽거나 영상을 보고, 짝과 함께 AI 윤리에 관한 질문을 만듭니다.',
  q:'AI가 우리를 도와줄 때도 사람이 직접 판단해야 할 일은 무엇일까요?',
  text:'학교 도서관의 책 한 대목, 어린이 신문 기사 한 편, EBS 영상 한 장면 등에서 수업에 쓸 자료 하나를 고릅니다. AI가 직접 등장하지 않는 자료도 활용할 수 있습니다.',
  list:[
   ['기억에 남는 장면 찾기',8,'자료를 함께 읽거나 보고 기억에 남는 장면과 AI가 한 일을 배움첩에 적습니다. AI가 나오지 않으면 “이때 AI가 있었다면 어떤 일을 했을까?” 하고 상상해 봅니다.'],
   ['누구에게 어떤 영향을 줄지 살피기',10,'AI의 도움을 받는 사람과 어려움을 겪을 수 있는 사람을 떠올립니다. 배움첩에서 이 상황에 꼭 필요한 윤리원칙을 고르고 그 까닭을 생각합니다.'],
   ['나의 첫 질문 만들기',10,'고른 원칙을 자료 속 상황과 연결해 친구와 의견이 다를 수 있는 질문을 만듭니다. 예를 들어 “AI가 내게 맞는 영상을 추천할 때 내 시청 기록을 어디까지 써도 될까?”처럼 묻고, 내 생각과 까닭을 적습니다.'],
   ['짝과 함께 ‘우리의 질문’ 만들기',12,'서로의 질문에 답하고 “왜 그렇게 생각해?”라고 한 번 더 물어봅니다. 짝의 생각과 까닭을 적고, 함께 더 알아보고 싶은 점을 ‘우리의 질문’으로 만들어 학급에 소개합니다.']
  ],
  need:'책·기사·뉴스·영상 등에서 고른 자료 한 가지, 학생 1인당 배움첩 1장, 필기구',
  product:'‘나의 질문’과 내 생각, 짝과 함께 만든 ‘우리의 질문’',next:'question',nextLabel:'2~3차시(가) 질문 탐험'},
 {id:'question',num:'2~3차시(가)',phase:'서책·시비',title:'인간다움의 숨겨진 비밀을 찾는 질문 탐험',shortTitle:'질문 탐험',tag:'에피소드 7',intro:'인간석에 앉아 묻고 답하며 천 년 뒤에 남길 질문을 만듭니다.'},
 {id:'trial',num:'2~3차시(나)',phase:'서책·시비',title:'AI딜레마 서당법정',tag:'에피소드 9',intro:'인물의 입장에서 토의하고 책임 저울과 판결문을 완성합니다.',q:'AI의 답을 믿고 잘못된 정보를 발표했다면 누구의 책임일까요?',text:'우민이는 언제나 자기 편을 들어 주는 AI 닉스의 말을 믿고 발표를 준비했습니다. 서당 법정에서 우민이와 닉스, 주변 사람들의 이야기를 듣고 어떤 책임을 나눠야 할지 판단합니다.',list:[['상황 살피기','에피소드 9를 읽고 처음 생각을 책임 저울에 표시합니다.'],['입장 나누기','같은 역할을 맡은 친구끼리 모여 인물이 한 일과 그렇게 한 까닭을 정리합니다.'],['서당 법정 열기','원래 모둠으로 돌아와 인물의 입장에서 서로 묻고 답합니다.'],['판단 다지기','판결문에 앞으로 확인할 행동과 판단의 기준이 될 질문을 남기고, 책임 저울을 다시 살펴봅니다.']],need:'상황 강독본, 역할 카드, 문답 쪽지, 책임 저울, 판결문, 색 스티커 또는 색펜, 족자 또는 A3 용지, 풀',product:'모둠의 책임 저울과 판결문',next:'pledge',nextLabel:'4차시 우리의 AI윤리 선언'},
 {id:'pledge',num:'4차시',phase:'선언',title:'생각을 모아 약속으로 우리의 AI윤리 선언',shortTitle:'우리의 AI윤리 선언',tag:'디지털 시민성 실천',intro:'모둠의 실천 약속은 병풍에, 내가 지킬 한 문장은 책갈피에 담습니다.',q:'인공지능과 함께 살아가기 위해 어떤 가치를 지키고, 어떻게 실천해야 할까요?',text:'질문 탐험에서 만든 질문이나 서당 법정의 판결문을 다시 펼칩니다. 그때 중요하게 여긴 가치를 찾아 학교와 집에서 지킬 행동으로 바꿔 봅니다.',list:[['서당 문 열기 · 2분','탐구 질문을 읽고 오늘 완성할 모둠 병풍과 개인 책갈피를 살펴봅니다.'],['배움을 되새기다 · 8분','지난 시간에 내린 판단과 그 까닭을 떠올려 가치 서첩에서 남기고 싶은 가치를 고릅니다.'],['지혜를 삶에 비추다 · 10분','모둠별로 이야기 두루마리 한 편을 읽고, 어떤 가치를 왜 먼저 지켜야 하는지 토의합니다.'],['약속을 새기다 · 15분','각자의 약속을 모아 한 문장으로 다듬습니다. 한 폭씩 모아 병풍을 완성하고 발표합니다.'],['서당의 약속, 세상으로 · 5분','책갈피에 한 문장을 남기고, 언제 실천할지 짝에게 들려줍니다. “AI가 답해도, 판단은 내가!”를 함께 외칩니다.']],need:'가치 서첩, 이야기 두루마리, 병풍 도안과 받침 또는 접은 A3 용지, 붓펜 또는 사인펜, 풀, 붙임쪽지, 책갈피',product:'모둠 AI 윤리 선언문 병풍과 개인 책갈피',next:'home',nextLabel:'수업 개요로 돌아가기'}
];
const materials={
 firstQuestion:{title:'나의 질문',desc:'AI가 사람에게 미치는 영향을 살피고 짝과 함께 ‘우리의 질문’을 만드는 활동지',ext:'pdf',count:1,note:'A4 한 쪽을 학생 수만큼 인쇄하세요. 책·기사·뉴스·영상 등 다양한 자료와 함께 사용할 수 있습니다.'},
 certificate:{title:'이수증 양식',desc:'학교명과 일시, 학생 이름을 바꿔 사용하는 한글 양식',ext:'hwpx',count:1,note:'학교명, 과정명, 운영 일시와 학생 이름을 수정해 사용하세요.'},
 activity:{title:'가치 서첩으로 생각 나누기',desc:'모둠 활동 장면',ext:'gif',count:1,note:'가치를 고른 까닭을 말하고 친구의 생각을 들어 봅니다.'},
 plan:{title:'교수·학습 과정안',desc:'탐구 질문, 활동별 발문과 평가 관점',ext:'hwpx',count:1,note:'한글 문서 첫 쪽입니다. 전체 내용은 HWPX 파일에서 확인하세요. 수업 화면 번호와 세부 시간은 웹 안내의 PPT 기준을 따릅니다.'},
 slides:{title:'수업 PPT',desc:'인간석 문답과 모둠별 질문 만들기 안내',ext:'pptx',count:33,note:'수업용 원본에는 화면마다 교사용 발표자 노트가 있습니다. 33번은 수업 준비용 숨김 화면입니다.'},
 book:{title:'학생용 배움첩',desc:'주장의 허점 찾기, 인간석 문답과 질문 만들기',ext:'pdf',count:3,note:'1쪽은 주장과 근거, 2쪽은 인간석 문답, 3쪽은 질문 만들기입니다.'},
 cue:{title:'역할극 큐카드',desc:'여섯 배역으로 읽는 3막 대본 · 개인별 1부',ext:'pdf',count:3,note:'PPT 11~13에서 장면을 확인하고 큐카드의 대사를 읽습니다.'},
 cards:{title:'질문패 8종',desc:'모둠별 1세트 · 4장 인쇄 후 점선을 따라 오리기',ext:'pdf',count:4,note:'한 쪽에 질문패가 두 장씩 있습니다. PPT 22~23에서 예시를 살펴본 뒤 질문패로 문답합니다.'},
 guide:{title:'학교 활용 안내서',desc:'수업 개요와 준비물, 차시별 활동 산출물',ext:'pdf',count:1,note:'네 차시의 수업 흐름과 준비물을 한 장에 담았습니다. PDF를 내려받으면 자료명을 눌러 각 자료를 열 수 있습니다.'}
};
const flow=[
 [
 {name:'기록을 살피다',min:10,range:[1,9],pic:7,focus:'“회장 선거 공약 알려 줘.” 이 한 줄로 그 친구를 얼마나 알 수 있을까요?',steps:['질문 기록을 읽고, 기록에서 확인할 수 있는 것과 짐작한 것을 나누어 칠판에 적습니다.','인간을 지워 버리기로 한 로봇들의 이야기를 읽습니다. 분석 AI의 결론에 동의하는지 손으로 표시하고 짝과 이유를 나눕니다.','배움첩 1쪽의 로봇 3원칙에서 ‘인간’을 찾아봅니다. 인간을 한 번도 본 적 없는 로봇도 원칙을 지켜야 할지 묻습니다.'],tip:'책이 있으면 에피소드 7을 미리 읽고, 없으면 PPT 7~13으로 진행합니다. 로봇 3원칙은 소설 속 설정입니다. 학생의 실제 대화 기록을 공개할 필요는 없습니다.',stuff:[['book',1]]},
 {name:'로봇 회의를 열다',min:15,range:[10,13],pic:10,focus:'사람을 닮은 로봇을 부르는 말이 남아 있다면, 누가 로봇을 만들었는지도 알 수 있을까요?',steps:['PPT로 역할을 확인하고 큐카드에서 맡은 대사에 표시합니다. 해설, 의장 AI, 서기 AI, 유지파, 반대파, 분석 AI를 3분 안에 나눠 맡습니다.','큐카드의 세 장면을 4분씩 읽습니다. 첫 장면에서는 오래된 말과 원칙, 두 번째에서는 수억 년이 흘렀다는 주장의 근거를 살핍니다.','마지막 장면에서 잠시 멈추고 의장이 결정을 내리기 전 누구의 말을 더 들어야 하는지 묻습니다.'],tip:'큐카드에는 PPT의 다섯 역할에 서기 AI가 더해집니다. 5명은 해설이 서기를 겸하고, 4명은 해설이 의장과 서기도 맡습니다. 6명은 한 역할씩 맡습니다.',stuff:[['cue',1]]},
 {name:'근거의 허점을 찾다',min:15,range:[14,16],pic:14,focus:'질문이 수천 개라도 그 뒤에 한 행동이 하나도 남아 있지 않다면 어떨까요?',steps:['배움첩 1쪽에서 세 주장의 허점을 고른 뒤, 짝과 비교하고 이유를 말합니다.','유지파는 ‘창조자’라는 말, 반대파는 긴 시간에 기댑니다. 분석 AI와 의장은 질문 기록만으로 모든 인간을 판단했습니다.','내가 의장이라면 무엇을 더 확인할지 말합니다. 다음 시간에 인간에게 직접 묻고 싶은 질문을 칠판에 남깁니다.'],tip:'세 주장의 허점은 순서대로 ㉡ 추상으로의 도피, ㉢ 무한으로의 도피, ㉠ 성급한 일반화입니다. 먼저 자기 말로 설명하게 한 뒤 용어를 소개하세요.',observe:'주장의 근거가 충분한지 말하고 추가로 필요한 정보를 제안하는지 살핍니다.',stuff:[['book',1]]}
 ],
 [
 {name:'인간석에서 묻고 답하다',min:20,range:[17,24],pic:18,focus:'AI에게 도움을 받은 뒤에 여러분이 직접 결정한 일은 무엇인가요?',steps:['한 명은 천 년 전 인간이 되어 인간석에 앉고, 나머지는 AI 의장단이 됩니다. 질문패 6번으로 시범을 보이고 판정 기준을 확인합니다.','질문패를 뽑아 묻고, “그다음엔요?”라고 한 번 더 묻습니다. 배움첩 2쪽에 답변의 핵심과 판정을 적으며 한 차례 2분씩 네 번 자리를 바꿉니다.','판단에 영향을 준 말 한마디를 인용해 최종 판정과 까닭을 적습니다. 기록만 봤을 때의 생각과 비교합니다.'],tip:'○는 스스로 판단한 대목이 있음, △는 더 듣고 싶음, ×는 아직 근거를 찾기 어려움입니다. 역할 속 답변에 담긴 생각을 살핍니다. 5~6명이라면 두 명이 이유와 결정을 나눠 답해도 좋습니다.',observe:'AI에게 물은 까닭과 자신이 스스로 정할 수 있는 일을 구분해 말하는지 듣습니다.',stuff:[['book',2],['cards',3]]},
 {name:'천 년 뒤에 남길 질문을 만들다',min:15,range:[25,29],pic:27,focus:'나중에 로봇이 질문 한 줄만 읽어도 우리의 고민을 알 수 있을까요?',steps:['“회장 선거 공약 알려 줘.”를 다시 읽고, 말수가 적은 친구의 의견까지 담고 싶었던 마음을 어떻게 드러낼지 생각합니다.','생각의 추, 윤리의 추, 스스로의 추를 살핍니다. 내가 고민한 일, 지키고 싶은 가치, 직접 판단할 일을 떠올려 배움첩 3쪽에 씁니다.','돌아가며 질문을 읽고 세 가지 추 중 어떤 것이 보이는지 이야기합니다. 함께 남길 질문 한 줄을 골라 모둠의 말로 다듬습니다.'],tip:'시작이 어렵다면 “나는 (   )을 소중하게 생각해. 그런데 (   )할 때 어떻게 하면 좋을까?”라는 틀을 제안하세요. 질문 저울은 더 나은 질문으로 다듬을 때 씁니다.',observe:'친구의 의견을 반영해 질문에 자신의 고민과 소중히 여기는 가치를 담았는지 확인합니다.',stuff:[['book',3]]},
 {name:'모둠의 질문을 나누다',min:5,range:[30,32],pic:30,focus:'오늘 내가 찾은 인간다움은 무엇인가요?',steps:['모둠의 질문을 배움첩에 옮겨 적고 발표합니다. 다른 모둠은 어떤 가치를 소중히 여겼는지 한마디씩 돌려줍니다.','처음의 탐구 질문을 다시 읽고 “오늘 내가 찾은 인간다움은 ___이다.”를 완성합니다.','모둠 질문을 모아 4차시의 실천 약속으로 이어 갑니다. 다 함께 “AI가 답해도, 판단은 내가!”를 외칩니다.'],tip:'발표 3분, 개인 성찰 1분, 마무리 1분으로 운영합니다. 두루마리가 없으면 A3 용지에 모둠 질문을 쓰거나 칠판에 모아 두어도 좋습니다.',stuff:[['book',3]]}
 ]
];
const prompts=[
['숙제를 요약해 달라고 했지요?','AI가 너보다 더 잘 쓸 것 같아서 그렇게 물은 건가요?'],
['친구에게 뭐라고 답할지 AI에게 물었지요?','친구의 마음은 본인이 더 잘 알지 않아요?'],
['“내가 잘못한 거야?”라고 물었지요?','옳고 그름을 왜 AI에게 정해 달라고 했어요?'],
['“몰라. 그냥 짧게 말해.”라고 했지요?','생각하는 게 귀찮았던 건가요?'],
['AI를 쓰면 어떤 느낌인지 AI에게 물었지요?','인간의 느낌을 AI가 대신 알 수 있다고 생각했나요?'],
['회장 선거 공약을 AI에게 물었지요?','그 공약은 정말 본인 생각인가요?'],
['“AI, 너 남자야? 여자야?”라고 물었지요?','왜 AI를 사람처럼 대했어요?'],
['“이거 어떻게 해야 해?”라고 물었지요?','스스로 먼저 할 수 있었던 것은 무엇일까요?']
];

;
const courtNotes=["모둠마다 역할카드, 상황이해 강독본, 두 색 스티커, 책임 저울, 문답 쪽지, 판결문과 족자를 준비합니다. 인쇄용 활동지는 수업 자료실에서 받으세요.", "2차시는 서책(書冊), 3차시는 시비(是非)입니다.", "네 가지 물음을 순서대로 읽고 학생들의 경험을 들어 봅니다.", "서당 법정의 두 물음을 함께 읽습니다.", "서책에서 상황과 입장을 살피고, 시비에서 판단의 기준을 세워 판결합니다.", "탐구 질문을 읽고 마지막에 자신의 답을 정리할 수 있게 안내합니다.", "박형빈, 『질문으로 답을 찾는 인공지능 시대 인간 수업』 에피소드 9, 111~119쪽을 읽습니다. 활동지의 강독본은 10~11쪽에 있습니다.", "활동지 8쪽에서 일곱 칸 중 각자 한 칸을 고릅니다. 두 차례 사용할 스티커 색을 먼저 정하고 첫 표시는 그대로 둡니다.", "활동지 1~6쪽 역할카드를 나눕니다. 여섯 명이면 친구를 더합니다.", "활동지 10~11쪽을 펼칩니다. 여섯 명 모둠에서는 장면 1~2의 해설을 판사가, 장면 3~4의 해설을 친구가 읽습니다.", "역할 모임에서 들은 생각을 쓰는 ③은 남겨 둡니다. 판사는 재판 메모와 문답 쪽지를 확인합니다.", "판사 모임에서 돌아가며 말하기, 서로 질문하기, 판사 질문하기 순서를 익힙니다. 문답 쪽지는 활동지 7쪽입니다.", "원래 모둠으로 돌아가 역할카드, 판결문, 책임 저울을 준비합니다.", "판사는 모둠원이 돌아가며 말할 때 양쪽 입장을 한두 낱말로 메모합니다.", "질문을 받은 사람은 역할카드의 말하기 예시를 참고합니다.", "활동지 9쪽에 함께 판결문을 씁니다. 셋째 칸에는 토의에서 찾은 질문을 적고 모둠원 모두 수결합니다.", "처음 스티커는 남겨 두고 다른 색으로 한 번 더 표시합니다. 활동지 8~9쪽을 족자에 붙여 발표합니다.", "우리 모둠이 판결 족자를 완성한 뒤에 예시를 보여 주세요. 파란 별은 책을 읽은 직후의 생각이고 빨간 별은 재판이 끝난 뒤의 생각입니다. 닉스 쪽에 파란 별 네 개가 보이는데, 빨간 별은 다섯 개 모두 우민 쪽에 있네요. 가운데 쪽지를 읽으며 생각이 달라진 까닭을 짐작해 볼까요? 이 모둠과 다른 판단을 내렸다면 그렇게 생각한 까닭을 들어 봅니다.", "이번에는 재판 뒤에도 친구들의 판단이 여러 칸에 나뉘어 있네요. 책임을 비슷하게 나누자고 생각한 친구는 어떤 이유를 들었을까요? 필요하면 앞 장으로 돌아가 판결문의 세 번째 항목을 번갈아 읽습니다. 질문서당은 내가 다시 확인했는지, 생각서당은 AI가 말하는 내용이 모두 사실인지 물었습니다. 다음 장에서는 우리 모둠이 만든 질문을 떠올리며 내 생각을 한 문장으로 써 봅니다.", "처음에 나눈 탐구 질문을 다시 읽습니다. 각자 생각을 한 문장으로 남길 시간을 줍니다.", "모둠별로 판결문과 책임 저울을 정리하며 서당 법정을 마무리합니다.", "수업 전 활동지 이름을 Ctrl 키를 누른 채 클릭해 PDF를 엽니다. 다른 학교에 안내할 때는 선생님들이 자료를 열 수 있는지 공유 범위를 확인하세요. 모둠마다 1~5쪽을 단면으로 한 부씩 인쇄해 가운데를 접습니다. 6명 모둠은 친구 역할카드(6쪽)를 추가합니다. 문답 쪽지(7쪽)는 잘라 판사에게 주고, 책임 저울(8쪽)과 판결문(9쪽)은 모둠별로 한 장씩 준비합니다. 강독본(10~11쪽)은 함께 읽기 편하도록 학생 수에 맞게 인쇄합니다. 이야기를 읽은 뒤와 판결문을 쓴 뒤에 서로 다른 색으로 표시합니다. 모둠 인원보다 색깔별로 한 장씩 더 준비해 저울 아래에 색을 표시하세요. 스티커 대신 색연필 두 자루를 써도 됩니다. 차시당 40분으로 조정한 예시입니다. 2차시는 1~12번 슬라이드, 3차시는 13~21번 슬라이드를 사용합니다. 2차시에는 이야기를 읽고 각자 먼저 판단한 뒤 대본을 읽고 같은 역할끼리 모입니다. 판사는 역할 모임에서 법정 진행 순서를 익힙니다. 3차시에는 원래 모둠으로 돌아와 서당 법정을 엽니다. 역할카드에는 인물의 마음을, 책임 저울에는 학생 자신의 판단을 표시하도록 안내하세요. 모둠에서 함께 찾은 질문을 판결문에 씁니다. 저울의 표시를 옮긴 학생과 그대로 둔 학생 모두에게 “어떤 장면이나 친구의 말이 판단의 근거가 됐니?”라고 묻습니다. 그 까닭을 적은 붙임쪽지와 책임 저울, 판결문을 족자에 붙이고 한 문장으로 수업을 마무리합니다. 책이 없으면 강독본을 먼저 읽고 역할을 정해 다시 읽습니다. AI의 답을 믿고 행동한 과정과 그 결과가 드러나는 뉴스 기사나 보도 영상으로 바꿀 때는 인물과 책임 저울의 질문도 사례에 맞게 고칩니다."];
;
const courtFlow=[
 [
 {name:'나를 위한 AI 상상하기',min:3,range:[1,6],pic:3,focus:'나만을 위한 AI가 있다면, 어떤 도움을 받고 싶나요?',steps:['AI에게 도움을 받은 경험이나 도움을 받고 싶은 일을 짝에게 들려줍니다.','언제나 내 편을 들어 주는 AI가 있다면 어떤 기분일지 잠깐 생각해 봅니다.','두 가지 질문을 함께 읽습니다. AI를 활용한 결과는 누구의 책임일까요? 나를 위한 AI라도 사용할 때 지킬 기준이 있을까요?'],tip:'학생이 기대하는 도움을 칠판에 간단히 적어 두세요. 마지막에 자신이 세운 기준과 비교합니다.',stuff:[]},
 {name:'상황을 살피고 첫 판단 남기기',min:20,range:[7,8],pic:8,focus:'우민이가 학교에 가기 싫어진 것, 누구의 책임이 더 클까요?',steps:['에피소드 9(111~119쪽)를 읽고, 우민이가 닉스를 믿게 된 말과 행동을 찾습니다. 책이 없으면 활동지 10~11쪽을 읽습니다.','역할을 나누기 전에 자기 생각으로 책임 저울 일곱 칸 중 한 칸을 정합니다. 첫 번째 색 스티커에 나만의 표시를 합니다.','“하나, 둘, 셋!”에 함께 붙입니다. 모둠별로 저울 아래 ‘1차·책 읽은 후’ 칸에 사용한 색을 표시합니다.'],tip:'다른 학생의 선택을 보기 전에 10초 동안 혼자 생각하게 합니다. 첫 판단은 그대로 남겨 두고, 교사는 어느 쪽이 맞는지 평가하지 않습니다.',stuff:[['workbook',10,'강독본 10~11쪽'],['workbook',8,'책임 저울 8쪽']]},
 {name:'인물의 입장에서 읽고 이야기하기',min:17,range:[9,12],pic:10,focus:'내가 맡은 인물은 그때 어떤 마음이었을까요? 어떤 대사에서 그렇게 느꼈나요?',steps:['판사, 우민, 닉스, 엄마, 선생님을 정합니다. 6명인 모둠은 친구를 더합니다. 각자 역할카드를 들고 자신을 소개합니다.','강독본에서 자기 대사에 표시하고 역할을 나눠 읽습니다. 멈춤 ①과 ②에서 닉스가 다음에 할 말을 예상합니다. 역할카드 뒷면에 인물의 마음과 까닭을 씁니다.','같은 역할끼리 모여 생각을 나누고 카드 ③에 한 줄을 보탭니다. 판사들은 교사와 함께 토의 순서를 익히고 문답 쪽지에서 질문을 고릅니다.'],tip:'역할 모임 장소를 미리 정해 주세요. 5명이면 판사가 해설을 맡고, 6명이면 판사와 친구가 해설을 두 장면씩 나눠 읽습니다. 판사는 재판 메모를 준비합니다.',observe:'인물의 마음과 입장을 이야기 속 대사나 행동을 근거로 설명하는지 살핍니다.',stuff:[['workbook',1,'역할카드 1~6쪽'],['workbook',10,'강독본 10~11쪽'],['workbook',7,'문답 쪽지 7쪽']]}
 ],
 [
 {name:'서당 법정에서 판단 기준 찾기',min:15,range:[13,15],pic:14,focus:'같은 일이 다시 생긴다면 AI의 답을 사용하기 전에 어떤 질문을 해 봐야 할까요?',steps:['원래 모둠으로 돌아갑니다. 판사가 법정을 열면 우민, 닉스, 엄마, 선생님, 친구 순서로 인물의 입장을 말합니다. 판사는 핵심을 메모합니다.','묻고 싶은 친구가 역할카드를 들고 발언권을 얻습니다. “○○에게 묻겠습니다. 왜 그렇게 했나요?”라고 질문합니다. 모두 한 번 이상 참여합니다.','판사가 문답 쪽지로 묻고 지목받은 인물이 답합니다. 여러 입장을 들은 뒤 AI 활용의 기준이 될 질문 한 가지를 함께 정합니다.'],tip:'인물을 비난하는 말이 나오면 “그때 어떤 행동이 누구에게 영향을 주었나요?”라고 다시 묻습니다. 역할카드의 말하기 예시를 활용해도 좋습니다.',observe:'다른 인물의 입장을 고려해 비슷한 상황에서 쓸 수 있는 판단 기준을 제안하는지 듣습니다.',stuff:[['workbook',5,'판사 카드 5쪽'],['workbook',7,'문답 쪽지 7쪽'],['workbook',9,'판결문 9쪽']]},
 {name:'판결문을 쓰고 책임 저울 다시 살피기',min:20,range:[16,19],pic:16,focus:'처음의 판단을 바꾸거나 그대로 둔 까닭은 무엇인가요? 어떤 말이 근거가 되었나요?',steps:['판결문에 마음을 이해해 줄 인물, 앞으로 점검할 행동, 판단 기준이 될 질문을 적고 모두 수결합니다.','다시 자기 생각으로 돌아옵니다. 처음과 다른 색 스티커에 같은 표시를 하고 저울에 붙입니다. 2차 색을 표시하고 바꾸거나 유지한 까닭을 붙임쪽지에 씁니다.','족자에 책임 저울, 판결문, 붙임쪽지를 배치해 붙이고 발표합니다. 완성한 뒤 PPT 18~19의 두 사례를 보며 판결문 속 질문을 비교합니다.'],tip:'가로형 부착 예시의 두 가지 배치 중 편한 것을 고릅니다. 판단이 바뀌었는지와 관계없이 근거를 묻고, AI를 만든 사람과 제공한 사람의 책임도 생각해 보게 합니다.',observe:'역할 속 의견과 자신의 판단을 구분하고, 판단의 근거를 실제 행동으로 연결하는지 살핍니다.',stuff:[['workbook',9,'판결문 9쪽'],['workbook',8,'책임 저울 8쪽'],['scroll',1,'족자 부착 예시'],['courtSlides',18,'완성 사례 2종']]},
 {name:'나의 행동을 위한 한 문장 쓰기',min:5,range:[20,21],pic:20,focus:'내가 AI의 답을 활용하기 전에 꼭 해 볼 일 한 가지는 무엇인가요?',steps:['처음의 탐구 질문으로 돌아가 모둠에서 찾은 판단 기준을 다시 읽습니다.','“AI가 알려 준 내용은 발표하기 전에 교과서와 비교해 보겠다.”처럼 스스로 실천할 행동을 한 문장으로 써서 짝과 나눕니다.','판결 족자와 개인의 문장을 다음 차시를 위해 보관합니다. “AI가 답해도, 판단은 내가!”를 함께 외치며 마칩니다.'],tip:'이 문장을 셋째마당의 가치 서첩, 모둠 선언문, 책갈피 활동으로 이어 갈 수 있습니다.',stuff:[['workbook',9,'판결문 9쪽']]}
 ]
];
const courseInfo=[
 {routes:['question','second','third','setup'],id:1,flow,notes:teachingNotes,materials:['plan','slides','book','cue','cards'],group:'4~6명',images:'hot-seat',scene:'인간석에 앉은 친구에게 질문패를 읽어 주고, 대답을 배움첩에 기록하는 모둠',caption:'인간석 문답',q:'인간을 ‘생각하는 존재’로 만드는 것은 무엇일까?',unit:'천 년 뒤의 질문',sample:3,
 headline:'로봇이 읽지 못한 한 줄의 사연',story:['천 년 뒤 로봇들이 오래된 데이터센터에서 질문 수천 개를 발견합니다. “회장 선거 공약 알려 줘.” 같은 기록만 읽고 인간은 스스로 생각하지 않는다고 결론 내립니다.','학생들은 로봇 회의의 대본을 읽고 주장의 근거를 따져 봅니다. 인간석에 앉아 기록에 담기지 않은 사정을 말한 뒤, 자신의 고민과 판단이 드러나는 질문을 만듭니다.'],
 titles:['로봇 회의에서 근거 찾기','인간석 문답과 질문 만들기'],steps:['이야기 읽기','역할극','근거 살피기','인간석 문답','질문 만들기','발표와 정리'],
 outcomes:[['개인 · 배움첩','친구에게 들은 말과 판정 근거를 적고 ‘오늘 내가 찾은 인간다움’을 한 문장으로 남깁니다.','book',3,'배움첩 3쪽'],['모둠 · 질문 두루마리','“AI가 추천한 공약에 말수가 적은 친구들의 바람도 담겼는지 우리는 어떻게 확인할 수 있을까?”','slides',30,'모둠 질문 발표 화면']]},
 {routes:['trial','trial-second','trial-third','trial-setup'],id:2,flow:courtFlow,notes:courtNotes,materials:['courtPlan','courtSlides','workbook','scroll'],group:'5~6명',images:'court',scene:'학생들이 책임 저울과 판결문, 붙임쪽지를 가로형 족자에 붙이고 있는 모습',caption:'판결 족자 만들기',title:'누구의 책임일까?',q:'인공지능의 활용 결과는 누구의 책임일까?',unit:'서당 법정',sample:6,
 headline:'언제나 내 편인 AI, 닉스',story:['우민이는 늘 자신의 편을 들어 주는 닉스를 믿고 과학 발표를 준비했습니다. 닉스가 알려 준 설명이 틀렸다는 사실을 알게 된 우민이는 왜 학교에 가기 싫어졌을까요?','학생들은 먼저 자신의 판단을 책임 저울에 남깁니다. 여러 인물의 입장에서 사건을 다시 살핀 뒤, 처음의 판단을 바꾸거나 유지한 까닭과 앞으로 확인할 일을 판결 족자에 담습니다.'],
 titles:['사건을 읽고 인물의 입장 살피기','서당 법정에서 판단 기준 세우기'],steps:['마음 열기','읽기와 첫 판단','강독과 역할 모임','서당 법정','판결문과 저울','나의 한 문장'],
 outcomes:[['개인 · 역할카드와 나의 한 문장','인물의 마음을 카드에 적습니다. 토의가 끝나면 내 입장에서 AI를 사용할 때 지킬 기준을 한 문장으로 남깁니다.','workbook',1,'역할카드 보기'],['모둠 · 판결 족자','두 색 스티커로 표시한 책임 저울, 모둠 판결문과 각자의 생각을 적은 붙임쪽지를 한자리에 모읍니다.','scroll',1,'족자 배치 2종 보기']]}
];
Object.assign(materials,{
 courtPlan:{title:'교수·학습 과정안',desc:'사건 이해부터 토의, 평가까지 담은 80분 수업안',ext:'hwpx',count:1,note:'원본 한글 문서의 첫 쪽입니다. 웹 수업 흐름은 PPT 22번의 차시별 예시를 따릅니다.'},
 courtSlides:{title:'수업 PPT',desc:'역할 토의와 서당법정 진행 안내',ext:'pptx',count:22,note:'2차시는 1~12번, 3차시는 13~21번입니다. 22번은 편집 화면에서 확인하는 교사용 숨김 화면입니다.'},
 workbook:{title:'서당 법정 활동지',desc:'역할카드, 문답 쪽지, 책임 저울, 판결문, 강독본',ext:'pdf',count:11,note:'1~6쪽 역할카드 · 7쪽 문답 쪽지 · 8쪽 책임 저울 · 9쪽 판결문 · 10~11쪽 상황이해 강독본'},
 scroll:{title:'판결 족자 부착 예시',desc:'책임 저울과 판결문, 붙임쪽지의 가로형 배치 두 가지',ext:'pdf',count:2,note:'왼쪽에 책임 저울을 붙입니다. 붙임쪽지는 판결문 오른쪽이나 책임 저울과 판결문 사이에 모읍니다.'}
});
const courtslips=[
 ['진짜 위로일까?', '닉스가 “정말 못된 애들이네.”라고 한 말, 우민이에게 정말 도움이 되었을까요?'],
 ['진짜 위로일까?', 'AI의 위로가 꼭 필요한 때는 언제일까요?'],
 ['AI 학습 도우미', '닉스가 “발표 내용을 한 번 같이 확인해 볼까?”라고 했다면 어땠을까요?'],
 ['AI 학습 도우미', '좋은 AI 학습 도우미라면 어떤 말을 해 줘야 할까요?'],
 ['책임 나누기','우민이가 다르게 할 수 있었던 일은 무엇일까요?'],
 ['책임 나누기','우민이 곁의 어른과 친구는 무엇을 도울 수 있었을까요?']
];

;
const pledgeNotes=["도입 2분 이내에 1~5번을 진행합니다. 40분 수업 배분은 도입 2분, 배움을 되새기다 8분, 지혜를 삶에 비추다 10분, 약속을 새기다 15분, 정리 5분입니다. 수업 전에 편집 화면에서 숨긴 23~24번을 확인하세요. 23번에 시간 배분과 인쇄 자료 링크, 24번에 활동 사진과 자료 배치 예시가 있습니다.", "“지난 시간에 우리가 내린 판단을 떠올려 봅시다. 오늘은 그 생각을 함께 지킬 약속으로 만들어 볼 거예요.”", "탐구 질문을 함께 읽습니다. “오늘 수업을 마칠 때는 이 질문에 여러분의 약속 한 문장으로 답해 봅시다.”", "목차를 짚으며 “지난 이야기를 떠올리고, 새 이야기를 읽고, 우리 모둠의 약속을 병풍 한 폭에 담을 거예요.”라고 안내합니다.", "목표 세 가지를 훑어보고, 모둠별로 만든 한 폭이 모여 우리 서당의 병풍이 된다는 점을 짚습니다.", "활동 1은 2~10분에 진행합니다. 6~10번에 4분, 11번과 활동 장면에 4분을 씁니다. 지난 차시에서 다룬 에피소드는 학생이 직접 설명합니다. 다른 에피소드는 교사가 대사의 배경을 한 문장으로 들려줍니다.", "“미래의 로봇이 인간이 AI에게 남긴 질문 기록만 보고 인간이 어떤 존재인지 판단했어요.” 한 학생이 분석 AI의 대사를 읽고, 나머지 학생은 로봇이 본 기록을 떠올립니다.", "“질문을 남기기 전과 답을 받은 뒤, 사람이 한 일도 기록에 남았을까요?” EP7을 배운 반에서는 배움첩에 남긴 질문이나 인간석에서 나온 이야기를 근거로 들어 봅니다.", "“우민이의 편을 들어 주는 AI 닉스가 우민이에게 이런 말을 했어요.” 한 학생이 닉스의 대사를 읽습니다. “우민이는 이 말을 듣고 처음에 어떤 기분이 들었을까요?”", "“조금 뒤 우민이에게 어떤 일이 생길까요? 닉스가 한마디 더 한다면 어떤 말이면 좋을까요?” EP9를 배운 반에서는 판결문이나 책임 저울을 떠올리며 판단의 근거를 말하게 합니다.", "6~9분에 개인 생각과 전체 나눔을 진행합니다. 서첩을 보고 각자 가치 한 가지를 고를 시간을 먼저 줍니다. “그 가치를 꼭 남겨야 한다고 생각한 장면은 어디인가요?” 서로 다른 가치를 고른 학생 두 명의 이유를 들어 봅니다.", "활동 2는 10~20분에 진행합니다. 12~14번에서 모둠별로 이야기를 확인하고 읽는 데 4분, 15번에서 토의하는 데 6분을 씁니다. “방금 고른 가치가 새로운 상황에서도 가장 중요할까요?”", "여섯 가지 제목을 함께 살펴본 다음 모둠별로 맡은 한 편을 확인합니다. 같은 모둠에는 같은 이야기를 한 사람에 한 장씩 나누어 줍니다. 모둠이 여섯보다 적으면 필요한 수만큼 이야기를 고르고, 더 많으면 같은 이야기를 두 모둠에 배정해도 됩니다.", "봉투에서 두루마리를 꺼내 조용히 읽습니다. “주인공이 고민에 빠진 대목을 손으로 짚어 보세요.” 봉투가 없으면 두루마리만 나누어 줍니다. 먼저 읽은 친구가 모둠원에게 줄거리를 짧게 들려줄 수 있습니다.", "14~20분에 토의합니다. 세 질문에 각각 2분씩 씁니다. 가치가 다르면 “그 가치를 지키지 못할 때 누가 어떤 어려움을 겪을까요?”라고 물어봅니다. 마지막 질문에서는 주인공이 다시 그 상황을 만났을 때 실제로 할 행동을 말하게 합니다.", "활동 3은 20~35분에 진행합니다. 핵심 가치 선정 2분, 선언문 쓰기 4분, 병풍 제작 5분, 발표 4분입니다. “이제 이야기 속 주인공을 위해 생각한 행동을 우리가 지킬 약속으로 바꿔 봅시다.”", "20~22분에 모둠의 핵심 가치 한 가지를 정합니다. “이야기 속 누구를 위해 그 가치를 먼저 지키면 좋을까요?” 여러 의견이 나오면 근거가 되는 장면을 다시 읽고 모둠의 선택을 정합니다.", "22~26분에 모둠 선언문을 만듭니다. 각자 한 문장을 적고, 돌아가며 읽은 뒤 좋은 표현을 모아 봅니다. “약속을 지키는 친구 옆에 있다면 무엇을 하는 모습이 보일까요?” 언제 무엇을 할지 구체적으로 드러나는지 확인합니다.", "26~31분에 병풍 한 폭을 만듭니다. 위에는 핵심 가치, 가운데에는 선언문, 아래에는 모둠 이름을 씁니다. 문장 읽기, 쓰기, 확인하기, 붙이기를 나누어 맡습니다. 다 쓴 모둠부터 교실 앞에 한 폭씩 나란히 놓습니다.", "31~35분에 완성한 병풍 앞에서 선언문을 읽습니다. 6모둠 기준으로 모둠당 30초씩 발표하고 남은 1분은 모둠 교대와 정리에 씁니다. “다른 모둠의 선언 중 내가 실천하고 싶은 약속 한 가지를 기억해 두세요.”", "35~39분에 책갈피를 씁니다. 마음에 남은 문장을 떠올리는 데 1분, 책갈피에 쓰는 데 3분을 줍니다. “이 문장을 떠올리며 가장 먼저 무엇을 실천할까요?” 글을 다 쓴 학생은 친구에게 들려줄 행동 한 가지를 생각합니다.", "39~40분입니다. 책갈피를 들고 짝에게 실천할 행동을 한 가지씩 짧게 말합니다. 교사가 “AI가 답해도,”라고 선창하면 학생은 “판단은 내가!”라고 답합니다. 한 번 더 다 함께 외치며 수업을 마칩니다. 학생용 마지막 화면입니다. 23~24번은 수업 전 교사가 확인하는 숨김 슬라이드입니다.", "수업 자료실에서 자료를 열거나 내려받으세요. 모둠마다 다른 이야기를 한 편씩 정해 해당 쪽을 모둠원 수만큼 인쇄합니다. 모둠이 일곱 이상이면 같은 이야기를 여러 모둠에 줄 수 있습니다. 활동 3은 가치 선정 2분, 선언문 쓰기 4분, 병풍 제작 5분, 모둠 발표 4분으로 진행합니다. 모둠이 선택한 가치와 약속이 서로 이어지는지, 약속을 어느 상황에서 어떻게 지킬지 말할 수 있는지 살핍니다.", "교사용 참고 사진입니다. 학생에게는 웹의 ‘활동 장면 재생’을 보여 줍니다. 책상 가운데에는 서첩을 한 장 놓고, 각자 읽을 두루마리는 개인별로 건넵니다. 이야기와 서첩은 수업 자료실에서 인쇄합니다. 토의가 멈추면 “그 가치를 지키지 못하면 누가 어떤 어려움을 겪을까요?”라고 묻습니다."];

;
const storyTitles=['안경을 벗자 다시 풀지 못했다?', '사라진 친구를 찾는 특별한 방법', '모두가 믿었던 가짜 뉴스', '인공지능이 뽑은 우리 반 대표', '인공지능이 완성한 포스터의 진짜 주인은?', '인공지능 로봇은 최고의 직원일까?'];
const pledgeFlow=[
 {name:'지난 시간의 판단에서 오늘의 약속으로',min:2,range:[1,5],pic:3,
 focus:'인공지능과 함께 살아가기 위해 어떤 가치를 지키고, 어떻게 실천해야 할까요?',
 steps:['지난 시간에 남긴 질문이나 판결문을 펼쳐 보고, 그때 내린 판단을 떠올립니다.','탐구 질문을 함께 읽고 오늘 만들 두 가지 결과물을 소개합니다. 모둠은 병풍 한 폭을, 개인은 책갈피 한 장을 만듭니다.'],
 stuff:[['pledgeSlides',19,'병풍 예시'],['pledgeSlides',21,'책갈피 예시']],
 tip:'도입은 2분 안에 마칩니다. 모둠별로 가치 서첩 한 장을 가운데 놓고, 두루마리는 모둠원이 같은 이야기를 읽도록 미리 준비합니다.'},
 {name:'배움을 되새기다',min:8,range:[6,11],pic:11,
 focus:'AI에게 인간다움을 알려 줄 마지막 기록에 어떤 가치를 남기고 싶나요?',
 steps:['지난 이야기를 떠올립니다(4분). 질문 탐험을 한 반은 인간석에서 나눈 문답을, 서당법정을 연 반은 책임 저울에 스티커를 붙인 까닭을 이야기합니다.','가치 서첩에서 한 가지를 고릅니다(3분). “저는 성장입니다. 스스로 질문하면서 전에 몰랐던 것을 알게 됐거든요.”처럼 이야기 속 장면을 들어 말합니다.','활동 장면을 봅니다(1분). 한 친구가 가리킨 가치를 보고 다른 친구가 어떤 말을 덧붙일 수 있을지 묻습니다.'],
 stuff:[['values',1,'AI 윤리 가치 서첩'],['activity',1,'활동 장면 재생'],['book',2,'(가) 배움첩'],['workbook',8,'(나) 책임 저울']],
 tip:'(가)는 “로봇이 본 기록에 사람이 스스로 생각한 과정도 남았나요?”, (나)는 “닉스는 우민이가 듣고 싶은 말과 꼭 필요한 말 중 무엇을 해 줘야 할까요?”라고 묻습니다. 배우지 않은 이야기는 교사가 짧게 소개합니다.',
 observe:'고른 가치가 왜 중요한지 이야기 속 말이나 행동을 근거로 설명하는지 살핍니다.'},
 {name:'지혜를 삶에 비추다',min:10,range:[12,15],pic:15,
 focus:'그 가치를 지키지 못하면 누가 어떤 어려움을 겪을까요?',
 steps:['모둠이 맡은 이야기 한 편을 각자 읽습니다(4분). AI의 도움을 받은 대목과 주인공이 고민하는 대목을 짚어 봅니다.','모둠에서 세 가지 질문을 2분씩 나눕니다. “어떤 가치를 먼저 지켜야 할까요?” “그렇게 생각한 까닭은 무엇인가요?” “그 가치를 지키려면 AI를 어떻게 써야 할까요?”','의견이 다르면 친구의 근거를 듣고, 각자 중요하게 여긴 가치가 어떻게 다른지 비교합니다.'],
 stuff:[['stories',1,'이야기 두루마리 6종'],['values',1,'AI 윤리 가치 서첩']],
 tip:'AI 안경 이야기에서 ‘성장’을 고른 학생에게 “다음에 혼자 풀 수 있으려면 어떤 순서로 공부하면 좋을까요?”라고 묻습니다. 여섯 편 중 모둠이 맡은 한 편만 읽습니다.',
 observe:'주인공의 고민을 찾고, 선택한 가치에 맞는 AI 활용 방법을 제안하는지 살핍니다.'},
 {name:'약속을 새기다',min:15,range:[16,20],pic:19,
 focus:'친구가 이 약속을 지키고 있다면, 어떤 모습이 보일까요?',
 steps:['이야기 속 장면을 근거로 모둠이 지킬 핵심 가치 하나를 고릅니다(2분).','각자 붙임쪽지에 쓴 약속을 읽고 한 문장으로 모읍니다(4분). 언제 무엇을 할지 구체적으로 씁니다.','병풍 도안 위에는 가치, 가운데에는 선언문, 아래에는 모둠 이름을 씁니다(5분). 모둠별로 한 폭씩 완성해 나란히 세웁니다.','모둠별로 선언문을 읽습니다(4분). 다른 모둠의 발표를 들으며 내가 실천할 약속을 하나 고릅니다.'],
 stuff:[['panel',1,'병풍 도안 A3'],['panelHow',1,'병풍 제작 방법'],['pledgeSlides',18,'선언문 예시'],['pledgeSlides',20,'완성한 병풍 한 폭']],
 tip:'“AI를 바르게 쓰겠습니다.”를 “숙제할 때 내 생각을 먼저 쓰고, AI의 답과 비교해 스스로 결정하겠습니다.”로 다듬어 봅니다. 6모둠이면 발표는 30초씩, 교대와 정리는 1분입니다.',
 observe:'선언문에서 모둠이 고른 가치가 드러나는지, 친구들이 실제로 해 볼 수 있는 행동을 담았는지 살핍니다.'},
 {name:'서당의 약속, 세상으로',min:5,range:[21,22],pic:21,
 focus:'내가 가장 먼저 실천할 약속은 무엇인가요?',
 steps:['책에서 마음에 남은 문장이나 내가 남기고 싶은 한 문장을 떠올립니다(1분).','책갈피에 한 문장을 쓰고 언제 실천하면 좋을지 생각합니다(3분).','짝에게 책갈피를 보여 주며 가장 먼저 할 행동을 말합니다. 선생님이 “AI가 답해도,” 하면 학생들이 “판단은 내가!”로 답하고 다 함께 한 번 더 외칩니다(1분).'],
 stuff:[['pledgeSlides',22,'다 함께 외칠 한 문장']],
 tip:'책 속 문장을 골랐다면 “이 문장이 떠오를 때 너는 어떤 행동을 하고 싶니?”라고 물어 생활 속 행동으로 이어 줍니다.',
 observe:'모둠의 약속과 자신의 생활을 연결해 실천할 일을 한 가지 말할 수 있는지 확인합니다.'}
];
courseInfo.push({
 id:3,routes:['pledge','pledge-flow','pledge-setup'],titles:['우리의 AI윤리 선언'],flow:[pledgeFlow],notes:pledgeNotes,
 group:'5~6명',unit:'병풍·책갈피',images:'pledge',scene:'네 학생이 모둠에서 만든 AI 윤리 선언문 병풍과 책갈피를 함께 살펴보는 장면',caption:'선언문 병풍과 책갈피',
 title:'생각을 모아 약속으로',q:lessons[3].q,
 materials:['pledgePlan','pledgeSlides','values','stories','panel','panelHow'],sample:19,steps:['도입','가치 찾기','이야기 토의','병풍 만들기','책갈피'],
 headline:'“AI를 바르게 쓴다”는 건 어떤 모습일까요?',
 story:['둘째마당에서 만든 질문이나 판결문을 다시 펼칩니다. 스스로 생각한 순간, 누군가의 답을 믿고 선택했던 순간을 돌아보며 지키고 싶은 가치를 찾습니다.','모둠에서 새 이야기를 한 편 읽고 그 가치를 지킬 방법을 토의합니다. “우리는 발표 전에 AI가 알려 준 내용을 책에서 한 번 더 확인하겠습니다.”처럼 교실에서 실천할 수 있는 약속을 만듭니다.'],
 outcomes:[['모둠 · AI 윤리 선언문 병풍','핵심 가치와 실천 약속을 모둠별로 한 폭에 담습니다. 나란히 세우면 우리 반의 병풍이 완성됩니다.','pledgeSlides',20,'병풍 한 폭 살펴보기'],['개인 · 나의 책갈피','마음에 남은 한 문장을 적고, 내가 가장 먼저 실천할 일을 짝에게 소개합니다.','pledgeSlides',21,'책갈피 활동 보기']]
});
Object.assign(materials,{
 pledgePlan:{title:'교수·학습 과정안',desc:'40분 수업 흐름과 교사 발문, 활동별 평가 관점',ext:'hwpx',count:1,note:'초등학교 5~6학년 대상 40분 수업입니다. 전체 내용은 한글 파일에서 확인하세요.'},
 pledgeSlides:{title:'수업 PPT',desc:'가치 탐구와 공동 약속 만들기 안내',ext:'pptx',count:24,studentEnd:22,note:'수업은 22번에서 마칩니다. 23번은 시간 배분과 준비물, 24번은 교사용 활동 사진입니다.'},
 values:{title:'AI 윤리 가치 서첩',desc:'존중, 공정, 책임 등 16가지 가치가 담긴 모둠용 서첩',ext:'png',count:1,note:'모둠마다 한 장씩 인쇄해 책상 가운데에 놓습니다. 고른 가치를 손으로 짚으며 까닭을 말합니다.'},
 stories:{title:'이야기 두루마리 6종',desc:'모둠별로 한 편을 골라 학생 수만큼 인쇄하는 이야기',ext:'pdf',count:6,note:'모둠이 읽을 한 쪽을 골라 모둠원 수만큼 인쇄합니다.'},
 panelHow:{title:'병풍 제작 방법',desc:'컬러 우드락에 도안을 붙이는 순서와 완성 예시',ext:'png',count:1,note:'A3 도안을 우드락 가운데에 올리고 위치를 맞춘 뒤 양면테이프나 풀로 붙입니다.'},
 panel:{title:'선언문 병풍 도안',desc:'모둠별 한 장씩 A3 세로로 단면 인쇄',ext:'pdf',count:1,note:'‘A3 받기’는 바로 인쇄할 수 있는 도안입니다. 드라이브의 A4 원본을 쓸 때는 용지를 A3로 선택하고 ‘용지에 맞추기’로 인쇄하세요.'}
});

function pledgeSummary(){
 return `<div class="twocol pledge-summary"><div class="day"><h3>4차시 · 선언(宣言)<small>40분</small></h3>
 ${pledgeFlow.map((s,j)=>`<a href="#pledge-flow/${j+1}"><b>${s.min}분</b><span>${s.name}</span>${ic('next',17)}</a>`).join('')}</div>
 <div class="day prior"><h3>지난 수업과 이어 보기</h3>
 <section><h4>2~3차시(가) 질문 탐험</h4><p>인간석에서 나눈 문답을 다시 읽고, 질문을 만드는 데 어떤 생각이 필요했는지 떠올립니다.</p>
 ${peek('book',2,ic('zoom',16)+'배움첩 2쪽','textlink')}</section>
 <section><h4>2~3차시(나) AI딜레마 서당법정</h4><p>책임 저울에 표시한 두 번의 판단을 비교하고, 판단을 바꾸거나 유지한 까닭을 이야기합니다.</p>
 ${peek('workbook',8,ic('zoom',16)+'책임 저울과 판결문','textlink')}</section></div></div>`;
}
function pledgeView(){
 const i=active.routes.indexOf(state),j=Math.min(4,Math.max(0,Number(location.hash.split('/')[1])-1||0))|0;
 const tabs=['한눈에 보기','4차시 수업','수업 준비'];
 const title=i===2?'수업 준비와 인쇄 자료':lessonHeading(lessons[3]);
 const nav=(i===0?introLesson(3):localnav(3)+`<div class="wrap short"><p class="eyebrow">셋째마당 · 4차시 · 40분</p><h1>${title}</h1></div>`)+
 `<nav class="subnav wrap" aria-label="셋째마당 상세 안내">${active.routes.map((key,n)=>`<a href="#${key}" ${i===n?'aria-current="page"':''}>${tabs[n]}</a>`).join('')}</nav>`;
 if(i===0)return nav+atGlance();
 if(i===2)return nav+setup();
 return nav+`<section class="wrap teaching"><div class="stepper five" aria-label="활동 순서">
 ${pledgeFlow.map((s,n)=>`<a href="#pledge-flow/${n+1}" ${n===j?'aria-current="step"':''}><span>${active.steps[n]}</span><small>${s.min}분</small></a>`).join('')}</div>
 ${board(0,j)}
 <div class="endlinks">${link(j?'pledge-flow/'+j:'pledge','btn outline',j?'이전 활동':'한눈에 보기')}${link(j<4?'pledge-flow/'+(j+2):'library/pledge','btn primary',j<4?'다음 활동 · '+active.steps[j+1]:'셋째마당 수업 자료')}</div></section>`;
}
function pledgePrep(){
 return `<div><h3>서첩과 두루마리 놓기</h3><p>가치 서첩은 책상 가운데에 둡니다. 같은 모둠에는 같은 이야기 한 편을 한 사람당 한 장씩 나누어 주세요. 여섯 모둠보다 많으면 이야기를 겹쳐 배정해도 됩니다.</p></div>
 <div><h3>병풍과 책갈피 준비하기</h3><p>A3 세로로 인쇄한 도안을 컬러 우드락 가운데에 맞춰 양면테이프나 풀로 붙입니다. 우드락이 없으면 칠판에 나란히 붙여도 좋습니다. 책갈피는 두꺼운 색지를 잘라 준비합니다. 모둠은 5~6명을 기본으로 하되 4명도 가능합니다.</p></div>`;
}
function pledgeSupplies(){
 return [
 ['values','가치 서첩','모둠당 한 장씩',group+'장',1],
 ['stories','이야기 두루마리','모둠이 맡은 한 쪽만 인원수만큼 인쇄',pupils+'장',1],
 ['panel','병풍 도안','모둠당 A3 한 장씩 단면 인쇄',group+'장',1],
 ['panelHow','컬러 우드락','A3 이상 · 칠판에 게시할 때는 생략 가능',group+'장',1],
 ['','붓펜과 풀','모둠당 한 세트씩 · 네임펜과 양면테이프로 대체 가능',group+'세트'],
 ['','붙임쪽지와 책갈피','한 사람당 한 장씩, 개인 필기구 준비','각 '+pupils+'장']];
}
function storiesIndex(){
 return `<details class="teacher stories-list"><summary>이야기 6편 중 한 편 열기 ${ic('chevron')}</summary>${storyTitles.map((title,n)=>peek('stories',n+1,`<b>${n+1}쪽</b> ${title}`,'story-page')).join('')}</details>`;
}

;
const lessonKits={"question":{"files":[["plan.hwpx","UEsDBBQAAAgAAABgmV3Tr/Fd4pkBAOKZAQBoAAAAKOq1kOyImO2VmeyKteqzvOygleyViClf65GY7Ke466eI64u5XyjqsIApX+yduOqwhOuLpOybgOydmCDsiKjqsqjsp4Qg67mE67CA7J2EIOywvuuKlCDsp4jrrLgg7YOQ7ZeYLmh3cHg=",104930],["slides.pptx","UEsDBBQAAAgAAABgmV3fspp/7V9fAO1fXwBcAAAAKOyImOyXhVBQVClf65GY7Ke466eI64u5XyjqsIApX+yduOqwhOuLpOybgOydmCDsiKjqsqjsp4Qg67mE67CA7J2EIOywvuuKlCDsp4jrrLgg7YOQ7ZeYLnBwdHg=",6250477],["book.pdf","UEsDBBQAAAgAAABgmV2Dipyyzo0FAM6NBQAkAAAAKOyekOujjDEp67Cw7JuA7LKpX+qwnOuzhCDrsLDrtoAucGRm",363982],["cue.pdf","UEsDBBQAAAgAAABgmV0jlPpqoMIBAKDCAQAuAAAAKOyekOujjDIp7Jet7ZWg6re5IO2BkOy5tOuTnF/qsJzrs4Qg67Cw67aALnBkZg==",115360],["cards.pdf","UEsDBBQAAAgAAABgmV3Rqd+MWgwCAFoMAgA9AAAAKOyekOujjDMp7KeI66y4IO2MqF/rqqjrkaDrs4Qg67Cw67aAX+yCrOyghCDsu6TtjIUg7ZWE7JqULnBkZg==",134234]],"tail":"UEsBAhQDFAAACAAAAGCZXdOv8V3imQEA4pkBAGgAAAAAAAAAAAAAAIABAAAAACjqtZDsiJjtlZnsirXqs7zsoJXslYgpX+uRmOynuOuniOuLuV8o6rCAKV/snbjqsITri6Tsm4DsnZgg7Iio6rKo7KeEIOu5hOuwgOydhCDssL7ripQg7KeI66y4IO2DkO2XmC5od3B4UEsBAhQDFAAACAAAAGCZXd+ymn/tX18A7V9fAFwAAAAAAAAAAAAAAIABaJoBACjsiJjsl4VQUFQpX+uRmOynuOuniOuLuV8o6rCAKV/snbjqsITri6Tsm4DsnZgg7Iio6rKo7KeEIOu5hOuwgOydhCDssL7ripQg7KeI66y4IO2DkO2XmC5wcHR4UEsBAhQDFAAACAAAAGCZXYOKnLLOjQUAzo0FACQAAAAAAAAAAAAAAIABz/pgACjsnpDro4wxKeuwsOybgOyyqV/qsJzrs4Qg67Cw67aALnBkZlBLAQIUAxQAAAgAAABgmV0jlPpqoMIBAKDCAQAuAAAAAAAAAAAAAACAAd+IZgAo7J6Q66OMMinsl63tlaDqt7kg7YGQ7Lm065OcX+qwnOuzhCDrsLDrtoAucGRmUEsBAhQDFAAACAAAAGCZXdGp34xaDAIAWgwCAD0AAAAAAAAAAAAAAIABy0toACjsnpDro4wzKeyniOusuCDtjKhf66qo65Gg67OEIOuwsOu2gF/sgqzsoIQg7Luk7YyFIO2VhOyalC5wZGZQSwUGAAAAAAUABQA5AgAAgFhqAAAA","filename":"질문탐험_수업자료_5종.zip"},"trial":{"files":[["courtPlan.hwpx","UEsDBBQAAAgAAABgmV1OdcXo+p4BAPqeAQBIAAAAKOq1kOyImO2VmeyKteqzvOygleyViClf65GY7Ke466eI64u5XyjrgpgpX0FJ65Sc66CI66eIIOyEnOuLueuyleyglS5od3B4",106234],["courtSlides.pptx","UEsDBBQAAAgAAABgmV3paXIPAKqKAACqigA8AAAAKOyImOyXhVBQVClf65GY7Ke466eI64u5XyjrgpgpX0FJ65Sc66CI66eIIOyEnOuLueuyleyglS5wcHR4",9087488],["workbook.pdf","UEsDBBQAAAgAAABgmV2JSpISCqQhAAqkIQAnAAAAKO2ZnOuPmeyngClBSeuUnOugiOuniCDshJzri7nrspXsoJUucGRm",2204682],["scroll.pdf","UEsDBBQAAAgAAABgmV0zBWAOb5ABAG+QAQBIAAAAKOywuOqzoOyaqSDsmIjsi5wg7IKs7KeEKeyEnOuLueuyleyglSDsgrDstpzrrLwg7KGx7J6QIOu2gOywqSDsmIjsi5wucGRm",102511]],"tail":"UEsBAhQDFAAACAAAAGCZXU51xej6ngEA+p4BAEgAAAAAAAAAAAAAAIABAAAAACjqtZDsiJjtlZnsirXqs7zsoJXslYgpX+uRmOynuOuniOuLuV8o64KYKV9BSeuUnOugiOuniCDshJzri7nrspXsoJUuaHdweFBLAQIUAxQAAAgAAABgmV3paXIPAKqKAACqigA8AAAAAAAAAAAAAACAAWCfAQAo7IiY7JeFUFBUKV/rkZjsp7jrp4jri7lfKOuCmClfQUnrlJzroIjrp4gg7ISc64u567KV7KCVLnBwdHhQSwECFAMUAAAIAAAAYJldiUqSEgqkIQAKpCEAJwAAAAAAAAAAAAAAgAG6SYwAKO2ZnOuPmeyngClBSeuUnOugiOuniCDshJzri7nrspXsoJUucGRmUEsBAhQDFAAACAAAAGCZXTMFYA5vkAEAb5ABAEgAAAAAAAAAAAAAAIABCe6tACjssLjqs6Dsmqkg7JiI7IucIOyCrOynhCnshJzri7nrspXsoJUg7IKw7Lac66y8IOyhseyekCDrtoDssKkg7JiI7IucLnBkZlBLBQYAAAAABAAEAKsBAADefq8AAAA=","filename":"AI딜레마_서당법정_수업자료_4종.zip"},"pledge":{"files":[["pledgePlan.hwpx","UEsDBBQAAAgAAABgmV2grjk4HJEBAByRAQBsAAAAKOq1kOyImO2VmeyKteqzvOygleyViClf7IWL7Ke466eI64u5KDTssKjsi5wpX+yDneqwgeydhCDrqqjslYQg7JW97IaN7Jy866GcLCDsmrDrpqzsnZggQUkg7Jyk66asIOyEoOyWuC5od3B4",102684],["pledgeSlides.pptx","UEsDBBQAAAgAAABgmV0M9RgaGiHyABoh8gBgAAAAKOyImOyXhVBQVClf7IWL7Ke466eI64u5KDTssKjsi5wpX+yDneqwgeydhCDrqqjslYQg7JW97IaN7Jy866GcLCDsmrDrpqzsnZggQUkg7Jyk66asIOyEoOyWuC5wcHR4",15868186],["values.png","UEsDBBQAAAgAAABgmV00/cZ9nlonAJ5aJwAkAAAAKOyekOujjDEpQUkg7Jyk66asIOqwgOy5mCDshJzssqkucG5n",2579102],["stories.pdf","UEsDBBQAAAgAAABgmV0kvyDmf84pAH/OKQAoAAAAKOyekOujjDIp7J207JW86riwIOuRkOujqOuniOumrCA27KKFLnBkZg==",2739839],["panel.pdf","UEsDBBQAAAgAAABgmV29UyahtV0CALVdAgAdAAAAKOyekOujjDMp67OR7ZKNIOuPhOyViF9BMy5wZGY=",155061],["panelHow.png","UEsDBBQAAAgAAABgmV2v0XMOuKUMALilDAA1AAAAKOywuOqzoOyaqSlBSeycpOumrOyEoOyWuOusuCDrs5Htko0g7KCc7J6RIOuwqeuylS5wbmc=",828856]],"tail":"UEsBAhQDFAAACAAAAGCZXaCuOTgckQEAHJEBAGwAAAAAAAAAAAAAAIABAAAAACjqtZDsiJjtlZnsirXqs7zsoJXslYgpX+yFi+ynuOuniOuLuSg07LCo7IucKV/sg53qsIHsnYQg66qo7JWEIOyVveyGjeycvOuhnCwg7Jqw66as7J2YIEFJIOycpOumrCDshKDslrguaHdweFBLAQIUAxQAAAgAAABgmV0M9RgaGiHyABoh8gBgAAAAAAAAAAAAAACAAaaRAQAo7IiY7JeFUFBUKV/shYvsp7jrp4jri7koNOywqOyLnClf7IOd6rCB7J2EIOuqqOyVhCDslb3sho3snLzroZwsIOyasOumrOydmCBBSSDsnKTrpqwg7ISg7Ja4LnBwdHhQSwECFAMUAAAIAAAAYJldNP3GfZ5aJwCeWicAJAAAAAAAAAAAAAAAgAE+s/MAKOyekOujjDEpQUkg7Jyk66asIOqwgOy5mCDshJzssqkucG5nUEsBAhQDFAAACAAAAGCZXSS/IOZ/zikAf84pACgAAAAAAAAAAAAAAIABHg4bASjsnpDro4wyKeydtOyVvOq4sCDrkZDro6jrp4jrpqwgNuyihS5wZGZQSwECFAMUAAAIAAAAYJldvVMmobVdAgC1XQIAHQAAAAAAAAAAAAAAgAHj3EQBKOyekOujjDMp67OR7ZKNIOuPhOyViF9BMy5wZGZQSwECFAMUAAAIAAAAYJldr9FzDrilDAC4pQwANQAAAAAAAAAAAAAAgAHTOkcBKOywuOqzoOyaqSlBSeycpOumrOyEoOyWuOusuCDrs5Htko0g7KCc7J6RIOuwqeuylS5wbmdQSwUGAAAAAAYABgB+AgAA3uBTAQAA","filename":"우리의_AI윤리선언_수업자료_6종.zip"}};
const pledgeArchive=lessonKits.pledge;

;
function filmButton(label='수업 안내 영상 보기',cls='primary'){
 return `<button type="button" class="btn ${cls} playfilm" data-film aria-label="${label} · 42초 전체 화면 재생" title="전체 화면으로 재생"><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><circle fill="none" stroke="currentColor" stroke-width="1.6" cx="12" cy="12" r="10"/><path fill="currentColor" d="M9 7l8 5-8 5z"/></svg>${label}<span>0:42</span></button>`;
}
function filmLibrary(){
 return `<div class="file-strip"><div><h3>수업 안내 영상</h3><small>MP4 · 42초</small></div><div class="actions">${driveOpen('film')}${filmButton('영상 보기','outline')}<button type="button" class="btn primary" data-film-download aria-live="polite">${ic('down',17)}영상 받기</button></div></div>`;
}
function commonLibrary(){
 return `<section class="common-files"><div class="bar"><h2>공통 자료</h2>${folder('common','영상·이수증 폴더')}</div>
 <div class="file-strips">
 <div class="file-strip"><div><h3>학교 활용 안내서</h3><small>PDF · 1쪽</small></div><div class="actions">${peek('guide',1,'미리보기','btn outline')}${get('guide','primary','PDF 받기')}</div></div>
 ${filmLibrary()}
 <div class="file-strip"><div><h3>이수증 양식</h3><small>HWPX</small></div><div class="actions">${driveOpen('certificate')}${peek('certificate',1,'미리보기','btn outline')}${get('certificate','primary','양식 받기')}</div></div>
 </div></section>`;
}
// Keep the original Full HD download byte-for-byte identical to the Drive master.
let filmRequest,filmURL;
function loadFilm(){
 if(filmRequest)return filmRequest;
 const parts=[15000000,13631273].map(async(size,index)=>{
  const response=await fetch('docs/lesson-film-3-'+(index+1)+'.bin');
  if(!response.ok)throw Error('Film unavailable');
  const data=await response.blob();
  if(data.size!==size)throw Error('Incomplete film');
  return data;
 });
 filmRequest=Promise.all(parts).then(data=>{
  filmURL=URL.createObjectURL(new Blob(data,{type:'video/mp4'}));
  return filmURL;
 }).catch(error=>{filmRequest=null;throw error});
 return filmRequest;
}
async function downloadFilm(btn){
 if(btn.disabled)return;
 const label=btn.innerHTML;
 btn.disabled=true;
 try{
  const a=document.createElement('a');
  if(!filmURL)btn.textContent='영상 준비 중…';
  a.href=filmURL||await loadFilm();
  a.download='(최종)AI윤리교실_오프닝_및_수업안내영상.mp4';
  document.body.appendChild(a);a.click();a.remove();
  btn.innerHTML=label;
 }catch{
  const fallback=document.createElement('a');
  fallback.href='assets/intro.mp4';
  fallback.download='AI윤리교실_수업안내영상.mp4';
  document.body.appendChild(fallback);fallback.click();fallback.remove();
  btn.innerHTML=label;
 }
 finally{btn.disabled=false}
}
// Playback uses ordinary, seekable media files. The original two parts are
// only used for an explicit download of the unmodified classroom master.
function initCinema(){
 const layer=document.getElementById('cinema');
 const video=layer.querySelector('video'),close=layer.querySelector('[data-exit]');
 const msg=layer.querySelector('.movie-error'),status=layer.querySelector('.movie-status');
 const formats=[
  {src:'assets/intro.mp4',type:'video/mp4; codecs="avc1.640028, mp4a.40.2"'},
  {src:'assets/intro.webm',type:'video/webm; codecs="vp9, opus"'}
 ];
 const backup='<a target="_blank" rel="noopener noreferrer" href="'+driveFiles.film+'">구글 드라이브에서 보기 ↗</a>'+
  '<a href="assets/intro.mp4" download="AI윤리교실_수업안내영상.mp4">MP4 받기</a>';
 const css=document.createElement('style');
 css.textContent=`
 #cinema .movie-error,#cinema .movie-status{
  background:rgba(18,33,32,.95);border:1px solid #ffffff3b;border-radius:16px;
  max-width:min(94vw,36rem);padding:1.2rem 1.4rem;line-height:1.55;font-size:1rem;
  max-height:calc(100dvh - 7rem);overflow:auto;box-shadow:0 8px 22px #0003;
 }
 #cinema .movie-status{pointer-events:none;font-size:.95rem}
 #cinema .film-choices{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;margin-top:.95rem}
 #cinema .film-choices>*{font:inherit;font-size:.94rem;margin:0;padding:.62rem .9rem;
  border-radius:9px;border:1px solid #ffffff66;text-decoration:none}
 #cinema .film-choices button{color:#103936;background:#f8f5ec;font-weight:700}
 #cinema .film-choices a:hover{background:#ffffff26}
 `;
 document.head.appendChild(css);
 let origin=null,entered=false,iosAttempt=false,seq=0,attempt=0,sources=[],pos=0,clock=0;
 const chromeParts=['header','main','footer'].map(k=>document.querySelector(k));
 const isOpen=()=>!layer.hidden;
 function clearMessage(){
  clearTimeout(clock);msg.hidden=true;status.hidden=true;
  if(msg.contains(document.activeElement))close.focus({preventScroll:true});
 }
 function show(message,label,action){
  clearMessage();
  msg.innerHTML='<span>'+message+'</span><div class="film-choices"><button type="button" data-video-action="'+action+'">'+label+'</button>'+backup+'</div>';
  msg.hidden=false;
 }
 function loading(){
  clearMessage();status.hidden=false;
  clock=setTimeout(()=>{
   if(isOpen()&&!status.hidden)show('영상 로딩이 길어지고 있어요.','다시 재생','retry');
  },10000);
 }
 function finish(){
  if(!isOpen())return;
  seq++;attempt++;entered=false;iosAttempt=false;
  layer.hidden=true;clearMessage();
  video.pause();video.removeAttribute('src');video.load();
  if(document.fullscreenElement===layer)document.exitFullscreen().catch(()=>{});
  else if(document.webkitFullscreenElement===layer)document.webkitExitFullscreen?.();
  if(video.webkitDisplayingFullscreen)video.webkitExitFullscreen?.();
  document.body.classList.remove('frozen');
  chromeParts.forEach(el=>el.inert=false);
  if(origin?.isConnected)origin.focus({preventScroll:true});
 }
 function change(){
  const full=document.fullscreenElement||document.webkitFullscreenElement;
  if(full===layer){entered=true;layer.setAttribute('aria-label','AI 윤리 교실 수업 안내 영상 · 전체 화면')}
  if(entered&&!full)finish();
 }
 function iosFull(){
  if(!isOpen()||!iosAttempt||video.readyState<1)return;
  try{video.webkitEnterFullscreen();iosAttempt=false}catch{}
 }
 function failure(token){
  if(!isOpen()||token!==attempt)return;
  attempt++;
  if(++pos<sources.length){startSource();return}
  show('영상을 불러오지 못했어요. 다시 재생하거나 드라이브에서 열어 주세요.','다시 재생','retry');
 }
 function startSource(resume=false){
  const token=++attempt;
  loading();
  if(!resume){
   video.src=sources[pos].src;
   video.load();
  }
  function rejected(err){
   if(!isOpen()||token!==attempt)return;
   if(err.name==='NotAllowedError'){
    show('재생 버튼을 한 번 더 눌러 주세요.','영상 재생','resume');
   }else if(err.name==='AbortError'&&!video.error){
    clearMessage();
   }else failure(token);
  }
  try{
   // Start directly in the click event so restrictive autoplay settings work.
   const task=video.play();
   if(task)task.catch(rejected);
  }catch(err){rejected(err)}
 }
 function begin(){
  pos=0;
  sources=video.canPlayType(formats[0].type)||!video.canPlayType(formats[1].type)?
   formats.slice():formats.slice().reverse();
  startSource();
 }
 function play(button){
  if(isOpen())return;
  const id=++seq;
  origin=button;entered=false;iosAttempt=false;
  layer.setAttribute('aria-label','AI 윤리 교실 수업 안내 영상');layer.hidden=false;
  document.body.classList.add('frozen');
  chromeParts.forEach(el=>el.inert=true);
  close.focus({preventScroll:true});
  begin();
  const full=layer.requestFullscreen||layer.webkitRequestFullscreen;
  if(full){
   try{
    const result=full.call(layer);
    result?.catch(()=>{if(id===seq&&video.webkitEnterFullscreen){iosAttempt=true;iosFull()}});
   }catch{}
  }else if(video.webkitEnterFullscreen){iosAttempt=true;iosFull()}
 }
 document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-film]'),download=event.target.closest('[data-film-download]');
  if(trigger)play(trigger);
  if(download)downloadFilm(download);
 });
 msg.addEventListener('click',e=>{
  const action=e.target.closest('[data-video-action]')?.dataset.videoAction;
  if(action==='resume')startSource(true);
  if(action==='retry')begin();
 });
 close.addEventListener('click',finish);
 document.addEventListener('fullscreenchange',change);
 document.addEventListener('webkitfullscreenchange',change);
 video.addEventListener('loadedmetadata',iosFull);
 video.addEventListener('webkitendfullscreen',finish);
 video.addEventListener('error',()=>{if(video.error&&pos<sources.length)failure(attempt)});
 video.addEventListener('playing',()=>{if(isOpen())clearMessage()});
 video.addEventListener('waiting',()=>{if(isOpen()&&!video.paused&&msg.hidden)loading()});
 video.addEventListener('pause',()=>{if(isOpen()&&!video.error&&msg.hidden)clearMessage()});
 video.addEventListener('ended',finish);
 window.addEventListener('hashchange',finish);
 window.addEventListener('pagehide',finish);
 document.addEventListener('keydown',e=>{if(isOpen()&&e.key==='Escape')finish()});
}
initCinema();


// Keep the original animated activity aligned with its frame at every zoom level.
const shapeObserver=new ResizeObserver(entries=>entries.forEach(({target})=>positionScene(target)));
function positionScene(el){
 const frame=el.parentElement;if(!frame)return;
 const overlay=frame.querySelector('.gif-scene');if(!overlay)return;
 const r=el.getBoundingClientRect(),p=frame.getBoundingClientRect();
 const w=r.width*7115922/18288000;
 Object.assign(overlay.style,{left:(r.left-p.left+r.width*5586039/18288000)+'px',top:(r.top-p.top+r.height*2591911/10287000)+'px',width:w+'px',height:w+'px'});
}
function updateScene(el,k,n){
 const frame=el.parentElement;
 frame.querySelector('.gif-scene')?.remove();shapeObserver.unobserve(el);
 if(k!=='activity'||n!==1)return;
 const gif=document.createElement('img');gif.src='assets/activity.gif';gif.className='gif-scene';gif.alt='';gif.setAttribute('aria-hidden','true');
 frame.appendChild(gif);positionScene(el);shapeObserver.observe(el);
 el.addEventListener('load',()=>positionScene(el),{once:true});
}

// Join the classroom materials into one ZIP without a second copy of the assets.
async function lessonZip(btn){
 const pack=lessonKits[btn.dataset.lessonKit];
 if(!pack)return;
 if(btn.disabled)return;
 const previous=btn.innerHTML;btn.disabled=true;
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 try{
  let chunks=[],n=0;
  for(const [filename,head,size] of pack.files){
   btn.textContent='자료 준비 중 '+(++n)+' / '+pack.files.length;
   const response=await fetch('docs/'+filename);
   if(!response.ok)throw Error();
   const data=await response.blob();
   if(data.size!==size)throw Error();
   chunks.push(bytes(head),data);
  }
  chunks.push(bytes(pack.tail));
  const url=URL.createObjectURL(new Blob(chunks,{type:'application/zip'}));
  const a=document.createElement('a');a.href=url;a.download=pack.filename;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),90000);
  btn.innerHTML=previous;
 }catch{
  btn.textContent='다시 받기';
  if(!btn.nextElementSibling?.classList.contains('kit-error')){
   const p=document.createElement('p');p.className='kit-error';p.setAttribute('role','alert');p.textContent='묶음 파일을 만들 수 없습니다. 자료실에서 개별 파일을 받거나 다시 시도해 주세요.';btn.after(p);
  }
 }finally{
  btn.disabled=false;
  if(btn.innerHTML===previous&&btn.nextElementSibling?.classList.contains('kit-error'))btn.nextElementSibling.remove();
 }
}

;
const $=s=>document.querySelector(s);
const icons={
 folder:'<path d="M2 19V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM2 10h20"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8L14 2Zm0 0v6h6M8 12h8M8 16h6"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 users:'<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.5 3.5 0 0 1 0 7m2 3q4 0 4 5"/>',
 time:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/>',
 check:'<path d="m5 12 4 4 10-10"/>', expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 box:'<path d="M3 7 12 3l9 4v11l-9 4-9-4ZM3 7l9 4 9-4m-9 4v11M7.5 5l9 4v4"/>',
 bulb:'<path d="M9 18h6m-5 3h4M8.5 15c0-3-3.3-3-3.3-7a6.8 6.8 0 0 1 13.6 0c0 4-3.3 4-3.3 7z"/>',
 shuffle:'<rect x="6" y="4" width="14" height="17" rx="2"/><path d="M3 17V4a3 3 0 0 1 3-3h10M10 10a3 3 0 1 1 4 3l-1 1M13 17h.1"/>',
 screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 22h8m-4-4v3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zm11-3h.3"/>'
};
const ic=(n,z=19)=>'<svg aria-hidden="true" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">'+icons[n]+'</svg>';
const link=(id,cls,title)=>`<a href="#${id}" class="${cls}">${title}</a>`;


const packedSlides=Object.freeze({"assets/courtSlides-01.jpg":["assets/courtSlides-01.bin",0,135134],"assets/courtSlides-02.jpg":["assets/courtSlides-01.bin",135134,111191],"assets/courtSlides-03.jpg":["assets/courtSlides-01.bin",246325,121376],"assets/courtSlides-04.jpg":["assets/courtSlides-01.bin",367701,74565],"assets/courtSlides-05.jpg":["assets/courtSlides-01.bin",442266,119613],"assets/courtSlides-06.jpg":["assets/courtSlides-06.bin",0,104103],"assets/courtSlides-07.jpg":["assets/courtSlides-06.bin",104103,94912],"assets/courtSlides-08.jpg":["assets/courtSlides-06.bin",199015,138185],"assets/courtSlides-09.jpg":["assets/courtSlides-06.bin",337200,121336],"assets/courtSlides-10.jpg":["assets/courtSlides-06.bin",458536,130430],"assets/courtSlides-11.jpg":["assets/courtSlides-11.bin",0,111219],"assets/courtSlides-12.jpg":["assets/courtSlides-11.bin",111219,135855],"assets/courtSlides-13.jpg":["assets/courtSlides-11.bin",247074,63966],"assets/courtSlides-14.jpg":["assets/courtSlides-11.bin",311040,126189],"assets/courtSlides-15.jpg":["assets/courtSlides-11.bin",437229,100270],"assets/courtSlides-16.jpg":["assets/courtSlides-16.bin",0,109311],"assets/courtSlides-17.jpg":["assets/courtSlides-16.bin",109311,140415],"assets/courtSlides-18.jpg":["assets/courtSlides-16.bin",249726,296840],"assets/courtSlides-19.jpg":["assets/courtSlides-16.bin",546566,286360],"assets/courtSlides-20.jpg":["assets/courtSlides-16.bin",832926,111159],"assets/courtSlides-21.jpg":["assets/courtSlides-21.bin",0,48830],"assets/courtSlides-22.jpg":["assets/courtSlides-21.bin",48830,145294],"assets/pledgeSlides-01.jpg":["assets/pledgeSlides-01.bin",0,142780],"assets/pledgeSlides-02.jpg":["assets/pledgeSlides-01.bin",142780,132560],"assets/pledgeSlides-03.jpg":["assets/pledgeSlides-01.bin",275340,151596],"assets/pledgeSlides-04.jpg":["assets/pledgeSlides-01.bin",426936,133286],"assets/pledgeSlides-05.jpg":["assets/pledgeSlides-01.bin",560222,142048],"assets/pledgeSlides-06.jpg":["assets/pledgeSlides-06.bin",0,135192],"assets/pledgeSlides-07.jpg":["assets/pledgeSlides-06.bin",135192,168181],"assets/pledgeSlides-08.jpg":["assets/pledgeSlides-06.bin",303373,144582],"assets/pledgeSlides-09.jpg":["assets/pledgeSlides-06.bin",447955,153817],"assets/pledgeSlides-10.jpg":["assets/pledgeSlides-06.bin",601772,139245],"assets/pledgeSlides-11.jpg":["assets/pledgeSlides-11.bin",0,254045],"assets/pledgeSlides-12.jpg":["assets/pledgeSlides-11.bin",254045,140075],"assets/pledgeSlides-13.jpg":["assets/pledgeSlides-11.bin",394120,175416],"assets/pledgeSlides-14.jpg":["assets/pledgeSlides-11.bin",569536,218281],"assets/pledgeSlides-15.jpg":["assets/pledgeSlides-11.bin",787817,245948],"assets/pledgeSlides-16.jpg":["assets/pledgeSlides-16.bin",0,137344],"assets/pledgeSlides-17.jpg":["assets/pledgeSlides-16.bin",137344,131049],"assets/pledgeSlides-18.jpg":["assets/pledgeSlides-16.bin",268393,147137],"assets/pledgeSlides-19.jpg":["assets/pledgeSlides-16.bin",415530,140502],"assets/pledgeSlides-20.jpg":["assets/pledgeSlides-16.bin",556032,149493],"assets/pledgeSlides-21.jpg":["assets/pledgeSlides-21.bin",0,135291],"assets/pledgeSlides-22.jpg":["assets/pledgeSlides-21.bin",135291,48017],"assets/pledgeSlides-23.jpg":["assets/pledgeSlides-21.bin",183308,160137],"assets/pledgeSlides-24.jpg":["assets/pledgeSlides-21.bin",343445,209874],"assets/slides-01.jpg":["assets/slides-01.bin",0,135134],"assets/slides-02.jpg":["assets/slides-01.bin",135134,116354],"assets/slides-03.jpg":["assets/slides-01.bin",251488,98846],"assets/slides-04.jpg":["assets/slides-01.bin",350334,67992],"assets/slides-05.jpg":["assets/slides-01.bin",418326,111776],"assets/slides-06.jpg":["assets/slides-06.bin",0,93313],"assets/slides-07.jpg":["assets/slides-06.bin",93313,141965],"assets/slides-08.jpg":["assets/slides-06.bin",235278,108650],"assets/slides-09.jpg":["assets/slides-06.bin",343928,116924],"assets/slides-10.jpg":["assets/slides-06.bin",460852,113453],"assets/slides-11.jpg":["assets/slides-11.bin",0,133511],"assets/slides-12.jpg":["assets/slides-11.bin",133511,123013],"assets/slides-13.jpg":["assets/slides-11.bin",256524,132235],"assets/slides-14.jpg":["assets/slides-11.bin",388759,125613],"assets/slides-15.jpg":["assets/slides-11.bin",514372,119040],"assets/slides-16.jpg":["assets/slides-16.bin",0,108145],"assets/slides-17.jpg":["assets/slides-16.bin",108145,62599],"assets/slides-18.jpg":["assets/slides-16.bin",170744,239575],"assets/slides-19.jpg":["assets/slides-16.bin",410319,105655],"assets/slides-20.jpg":["assets/slides-16.bin",515974,110507],"assets/slides-21.jpg":["assets/slides-21.bin",0,115769],"assets/slides-22.jpg":["assets/slides-21.bin",115769,133724],"assets/slides-23.jpg":["assets/slides-21.bin",249493,134547],"assets/slides-24.jpg":["assets/slides-21.bin",384040,118598],"assets/slides-25.jpg":["assets/slides-21.bin",502638,108960],"assets/slides-26.jpg":["assets/slides-26.bin",0,102333],"assets/slides-27.jpg":["assets/slides-26.bin",102333,115334],"assets/slides-28.jpg":["assets/slides-26.bin",217667,109988],"assets/slides-29.jpg":["assets/slides-26.bin",327655,112776],"assets/slides-30.jpg":["assets/slides-26.bin",440431,112009],"assets/slides-31.jpg":["assets/slides-31.bin",0,110804],"assets/slides-32.jpg":["assets/slides-31.bin",110804,43216],"assets/slides-33.jpg":["assets/slides-31.bin",154020,133220]});
const previewBundles=new Map();
function getPreviewBundle(file){
 if(!previewBundles.has(file)){
  const request=fetch(file).then(response=>{
   if(!response.ok) throw new Error('Failed to read '+file);
   return response.blob();
  }).catch(error=>{previewBundles.delete(file);throw error;});
  previewBundles.set(file, request);
 }
 return previewBundles.get(file);
}
const readyPictures=new Map();
async function showPicture(img,url){
 img.dataset.currentFrame=url;
 if(!Object.hasOwn(packedSlides,url)){img.src=url;return;}
 if(readyPictures.has(url)){img.src=readyPictures.get(url);return;}
 img.removeAttribute('src');
 try{
  const [file,start,size]=packedSlides[url];
  const data=await getPreviewBundle(file);
  if(data.size<start+size)throw Error('Incomplete preview');
  if(!readyPictures.has(url))readyPictures.set(url,URL.createObjectURL(data.slice(start,start+size,'image/jpeg')));
  if(img.dataset.currentFrame===url)img.src=readyPictures.get(url);
 }catch{
  if(img.dataset.currentFrame===url)img.alt='미리보기를 불러오지 못했습니다. 자료실에서 수업 PPT를 열어 주세요.';
 }
}
function pictureAttribute(url) {
 return (Object.hasOwn(packedSlides,url)?'data-packed':'src')+'="'+url+'"';
}

const src=(k,n=1)=>k==='guide'?'assets/guide-1.jpg?v=13':materials[k].ext==='png'?docs(k):'assets/'+(materials[k].ext==='hwpx'?k+'1.png':k+'-'+(materials[k].count>=10?String(n).padStart(2,'0'):n)+'.jpg');
const driveOpen=(k,label=k==='panel'?'드라이브 원본(A4)':'드라이브에서 열기')=>driveFiles[k]?`<a class="drive-open" href="${driveFiles[k]}" rel="noopener noreferrer" target="_blank" aria-label="${k==='film'?'수업 안내 영상':materials[k].title} 드라이브에서 열기 (새 창)">${label}</a>`:'';
const folder=(k,label='자료 폴더')=>`<a class="btn outline folder" target="_blank" rel="noopener noreferrer" href="${driveFolders[k]}" aria-label="${({question:'질문 탐험',trial:'AI딜레마 서당법정',pledge:'우리의 AI윤리 선언',common:'공통 자료',opening:'1차시',all:'전체 자료'})[k]||''} 구글 드라이브 폴더 열기 (새 창)">${ic('folder',18)}${label}</a>`;
const kit=c=>`<button type="button" class="btn primary" data-lesson-kit="${['question','trial','pledge'][c.id-1]}" aria-live="polite">${ic('down')}자료 ${c.materials.length}종 받기 <small>ZIP</small></button>`;
const docs=k=>'docs/'+k+'.'+materials[k].ext+(k==='guide'?'?v=13':'');
const downloadName=k=>k==='firstQuestion'?'(1차시 활용 활동지 예시)AI윤리서당_인간다움을_묻다_나의 질문.pdf':k==='guide'?'학생AI윤리교육_학교활용안내서_v2.pdf':`${k==='certificate'?'AI윤리교육':courseInfo[2].materials.includes(k)?'우리의_AI윤리선언':courseInfo[1].materials.includes(k)?'AI딜레마_서당법정':'질문탐험'}_${materials[k].title.replaceAll(' ','_')}${k==='panel'?'_A3':''}.${materials[k].ext}`;
const get=(k,cls='outline',label='다운로드')=>`<a class="btn ${cls}" href="${docs(k)}" download="${downloadName(k)}" aria-label="${materials[k].title}${k==='panel'?' A3':''} 다운로드">${ic('down',17)}${k==='panel'?'A3 받기':label}</a>`;
const peek=(k,n,txt,c='chip')=>`<button class="${c}" data-preview="${k}" data-page="${n}" type="button">${txt}</button>`;
const main=$('#main'), modal=$('#viewer');
let state='',group=5,pupils=24,welcomed=false;
let active=null;
const learning=courseInfo.flatMap(c=>c.routes);
function header(){
 const inCourse=['courses','opening','trial','pledge',...learning].includes(state);
 $('#header').innerHTML=`<div class="wrap top">
 <a class="brand" href="#home"><img src="assets/mark.svg" alt="" width="40" height="40"><span>서울특별시교육청 <b>학생 AI윤리교육</b></span></a>
 <nav aria-label="주 메뉴"><a href="#home" ${state==='home'?'aria-current="page"':''}>수업 개요</a>
 <div class="menu"><button type="button" id="courses-button" class="${inCourse?'current':''}" aria-expanded="false" aria-controls="choices">차시별 수업 ${ic('chevron',16)}</button>
 <div id="choices" hidden>${lessons.map((x,i)=>`<a href="#${x.id}"${x.shortTitle?' title="'+x.title+'"':''}><small>${chapters[i]} · ${x.num}</small>${x.shortTitle||x.title}</a>`).join('')}<a href="#courses">전체 수업 보기</a></div></div>
 <a href="#library" ${state==='library'?'aria-current="page"':''}>수업 자료실</a></nav>
 ${peek('guide',1,ic('file',18)+'학교 활용 안내서','btn outline guide')}</div>`;
 $('#foot').innerHTML=`<div class="wrap bottom">
 <div class="copyright">© 2026 서울특별시교육청 창의미래교육과 <span lang="en">All rights reserved.</span></div>
 </div>`;
}
function home(){return `<section class="hero"><div class="wrap">
 <div class="intro">
 <h1>AI윤리,<br><span>서당을 만나다</span></h1>
 <p class="lead">책·기사·영상에서 질문을 찾고,<br>생활 속 실천으로 잇는 초등 AI 윤리 수업</p>
 <div class="meta"><span>${ic('users',20)}초등 5~6학년</span><span>${ic('time',19)}총 4차시</span><span class="methods">${ic('book',19)}<b>자료 탐색, 토의, 역할극, <strong>가치 탐구, 공동 약속 만들기, 실천 다짐</strong></b></span></div>
 ${filmButton()}
 </div></div></section>
 ${courseCards()}
`}
const chapters=['첫째마당','둘째마당','둘째마당','셋째마당'];
function lessonHeading(x){
 return x.shortTitle ? x.title.replace(x.shortTitle, '<span class="title-end">'+x.shortTitle+'</span>') : x.title;
}
function courseCards(){
 return `<section class="wrap directory" id="courses"><div class="bar"><h2>차시별 수업 둘러보기</h2><p>${ic('info',17)}둘째마당은 가·나 중 하나를 선택해 운영합니다.</p></div>
 <div class="choice-grid">${lessons.map((x,i)=>`<a href="#${x.id}" class="course c${i}"><div class="cc">
 <div class="minor"><b>${chapters[i]}</b><span>${x.num}</span></div>
 <h3>${lessonHeading(x)}</h3><p>${x.intro.replace('천 년','천&nbsp;년')}</p>
 <span class="look">${ic('book',17)}수업 자세히 보기</span></div></a>`).join('')}</div></section>`;
}
function localnav(i){
 return `<div class="chapters"><nav class="wrap" aria-label="차시 선택">${lessons.map((l,j)=>`<a href="#${l.id}"${l.shortTitle?' title="'+l.title+'"':''} ${i===j?'aria-current="page"':''}><small>${chapters[j]}<span> · </span><b>${l.num}</b></small>${({opening:l.phase.replace(/(\S+ \S+)$/, '<span style="white-space:nowrap">$1</span>'),pledge:'AI윤리 선언'})[l.id]||l.shortTitle||l.title}</a>`).join('')}</nav></div>`;
}
function introLesson(i){
 const x=lessons[i],c=courseInfo.find(c=>c.id===i);
 return localnav(i)+`<section class="wrap lesson-intro ${c?'':'simple'}">
 <div><p class="eyebrow">${chapters[i]} · ${x.num} &nbsp; | &nbsp; ${x.phase}${c?' · '+x.tag:''}</p>
 <h1>${x.shortTitle?lessonHeading(x):c?c.title+'<br><span>'+x.title+'</span>':x.title}</h1>
 <p class="subtitle">${c?c.q:x.q}</p>
 ${c?`<div class="meta"><span>${ic('users')}${c.group}</span><span>${ic('time')}${i===3?40:80}분</span><span>${ic('book')}${c.unit}</span></div>`:''}</div>
 ${c?`<figure class="scene"><img src="assets/${c.images}.webp" alt="${c.scene}"><figcaption>활동 예시 · ${c.caption}</figcaption></figure>`:''}</section>`;
}
function courseView(){
 if(active.id===3)return pledgeView();
 const pos=active.routes.indexOf(state),x=lessons[active.id];
 return (pos===0?introLesson(active.id):localnav(active.id)+`<div class="wrap short"><p class="eyebrow">둘째마당 · ${x.num} · ${x.title}</p><h1>${[...active.titles,'수업 준비와 인쇄 자료'][pos-1]}</h1></div>`)+
 `<nav class="subnav wrap" aria-label="${x.title} 상세 안내">${active.routes.map((k,i)=>`<a href="#${k}" ${k===state?'aria-current="page"':''}>${['한눈에 보기','2차시 서책','3차시 시비','수업 준비'][i]}</a>`).join('')}</nav>`
 + (pos===0?atGlance():pos===3?setup():flowPage(pos-1));
}
function atGlance(){
 const c=active,deckID=c.materials[1],planID=c.materials[0];
 return `<div class="wrap glance">
 <div class="story"><h2>${c.headline}</h2>${c.story.map(s=>`<p>${s}</p>`).join('')}
 <div class="actions">${link(c.routes[1],'btn primary',ic('book')+(c.id===3?'4차시 수업 보기':'2차시 수업 보기'))}${peek(planID,1,ic('file')+'과정안 보기','btn outline')}</div></div>
 ${peek(deckID,c.sample,`<img ${pictureAttribute(src(deckID,c.sample))} alt="${lessons[c.id].title} 수업 PPT ${c.sample}번"><span class="mag">${ic('expand')}</span>`,'feature')}</div>
 <section class="soft"><div class="wrap overview"><div class="bar"><h2>${c.id===3?40:80}분 수업 흐름</h2><p>학생용 AI 계정이나 기기는 필요하지 않습니다.</p></div>
 ${c.id===3?pledgeSummary():`<div class="twocol">${c.flow.map((steps,d)=>`<div class="day"><h3>${d+2}차시 · ${d?'시비(是非)':'서책(書冊)'}<small>40분</small></h3>${steps.map((x,i)=>`<a href="#${c.routes[d+1]}/${i+1}"><b>${x.min}분</b><span>${x.name}</span>${ic('next',17)}</a>`).join('')}</div>`).join('')}</div>
 <div class="hint">${ic('info')}<span>웹 안내는 수업 PPT ${materials[deckID].count}번의 시간 배분과 실제 활동지 순서를 따릅니다. 한글 과정안의 세부 시간과 일부 화면 번호가 다릅니다.</span></div>`}
 </div></section>
 <section class="wrap outcomes"><h2>수업을 마치면 남는 것</h2><div class="twocol">
 ${c.outcomes.map(([name,desc,key,n,label])=>`<div><h3>${name}</h3><p>${desc}</p>${peek(key,n,ic('zoom',16)+label,'textlink')}</div>`).join('')}</div>
 <div class="actions">${link(c.routes.at(-1),'btn primary',ic('box')+'수업 준비물 확인')}${kit(c)}${folder(lessons[c.id].id)}</div></section>`;
}
function flowPage(d){
 const c=active,i=Math.max(0,Math.min(2,(Number(location.hash.split('/')[1])||1)-1))|0,path=c.routes[d+1];
 return `<section class="wrap teaching"><div class="stepper" aria-label="활동 순서">${c.flow[d].map((s,j)=>`<a href="#${path}/${j+1}" ${j===i?'aria-current="step"':''}><span>${c.steps[d*3+j]}</span><small>${s.min}분</small></a>`).join('')}</div>
 ${board(d,i)}
 <div class="endlinks">${link(i?path+'/'+i:d?c.routes[1]+'/3':c.routes[0],'btn outline',i?'이전 활동':d?'2차시 마지막 활동':'한눈에 보기')}${link(i<2?path+'/'+(i+2):d?'pledge':c.routes[2],'btn primary',i<2?'다음 활동 · '+c.steps[d*3+i+1]:d?'셋째마당 · 4차시':'3차시 시비')}</div></section>`;
}

function worksheetActions(){
 return `<div class="actions sheet-actions">${peek('firstQuestion',1,ic('zoom',17)+'미리보기','btn outline')}${get('firstQuestion','primary','PDF 받기')}</div>`;
}
function outline(i){
 const x=lessons[i];return introLesson(i)+`<div class="band"><div class="wrap columns"><section><h2>수업 흐름 <small class="flow-time">40분 운영 예시</small></h2><p>${x.text}</p>
 <ol class="timeline">${x.list.map(([title,minutes,t])=>`<li><h3>${title} <small class="flow-time">${minutes}분</small></h3><p>${t}</p></li>`).join('')}</ol>
 <p class="follow-up"><strong>다음 차시로 이어 가기</strong>‘우리의 질문’을 모아 두었다가 질문 탐험이나 AI딜레마 서당법정을 시작할 때 “판단하기 전에 무엇을 더 알아봐야 할까?”라고 물어보세요.</p></section>
 <aside class="side"><h3>학교에서 준비할 것</h3><p>${x.need}</p><h3>활동 산출물</h3><p>${x.product}</p>
 <div class="opening-sheet"><h3>활동지 예시 · 나의 질문</h3><p>학생용 배움첩 · A4 1쪽</p>${worksheetActions()}</div>
 <div class="actions">${filmButton('수업 안내 영상 보기','outline')}${peek('guide',1,ic('file')+'학교 활용 안내서','btn outline')}</div></aside></div>
 <div class="wrap endlinks">${link('courses','btn outline','전체 차시 보기')}${i===0?link('question','btn primary','2~3차시(가) 질문 탐험')+link('trial','btn primary','2~3차시(나) AI딜레마 서당법정'):link(x.next,'btn primary',x.nextLabel)}</div></div>`;
}
function board(d,i){
 const step=active.flow[d][i],slide=active.materials[1];return `<div class="step-content">
 <div class="screen">
 ${peek(slide,step.pic,`<img id="stage-slide" ${pictureAttribute(src(slide,step.pic))} alt="수업 PPT ${step.pic}번 크게 보기"><span class="mag">${ic('expand')}</span>`,'feature')}
 <div class="pager"><button data-slide="-1" aria-label="이전 화면">${ic('prev')}</button><select id="slide-label" aria-label="활동 화면 선택">${Array.from({length:step.range[1]-step.range[0]+1},(_,n)=>`<option value="${step.range[0]+n}">PPT ${step.range[0]+n}번</option>`).join('')}</select><button data-slide="1" aria-label="다음 화면">${ic('next')}</button></div>
 <details class="teacher"><summary>이 화면의 교사 노트 ${ic('chevron')}</summary><p id="slide-note"></p></details></div>
 <article><div class="eyebrow">${active.id===3?4:d+2}차시 · ${step.min}분 &nbsp; | &nbsp; PPT ${step.range.join('~')}</div><h2>${step.name}</h2>
 <blockquote>${step.focus}</blockquote><ol class="directions">${step.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
 <div class="actions">${step.stuff.map(([k,n,title])=>peek(k,n,ic('zoom',16)+(title||{book:'배움첩 '+n+'쪽',cue:'큐카드 3막',cards:'질문패 8종'}[k]))).join('')}${d===1&&i===0?'<button class="chip green" data-draw>'+ic('shuffle',17)+(active.id===2?'문답 쪽지 뽑기':'질문패 뽑기')+'</button>':''}</div>${active.id===3&&i===2?storiesIndex():''}</article></div>
 <div class="teach-tip"><h3>${ic('bulb')}지도 도움말</h3><p>${step.tip}</p>${step.observe?'<h3>'+ic('check')+'평가 관점</h3><p>'+step.observe+'</p>':''}</div>`
}
function stepPreview(n){
 const el=$('#stage-slide');if(!el)return;
 const f=active.flow[state===active.routes[1]?0:1].find(x=>n>=x.range[0]&&n<=x.range[1]);if(!f)return;
 showPicture(el,src(active.materials[1],n));el.alt='수업 PPT '+n+'번 크게 보기';el.parentElement.dataset.page=n;updateScene(el,active.materials[1],n);
 $('#slide-label').value=n;$('#slide-note').textContent=active.notes[n-1];
 $('[data-slide="-1"]').disabled=n<=f.range[0];$('[data-slide="1"]').disabled=n>=f.range[1];
}
function material(k){
 const v=materials[k],n={slides:3,courtSlides:6,workbook:8,pledgeSlides:3}[k]||1;
 return `<article class="resource">
 ${peek(k,n,`<img ${pictureAttribute(src(k,n))} loading="lazy" alt="${v.title} 미리보기"><span class="mag">${ic('zoom')}</span>`,'paper '+k)}
 <div class="desc"><div class="file-row"><small>${v.ext==='pptx'?'PPT':v.ext.toUpperCase()}${v.ext==='pdf'?' · '+v.count+'쪽':''}</small>${driveOpen(k)}</div>
 <h3>${v.title}</h3><p>${v.desc}</p><div class="actions">${peek(k,1,v.ext==='hwpx'?'첫 쪽 보기':'미리보기','btn outline')}${get(k,'primary','받기')}</div></div></article>`
}
function materialsBlock(c,full){
 const x=lessons[c.id];
 return `<section class="material-block ${x.id}"><div class="bar supply"><div>${full?`<div class="eyebrow">${chapters[c.id]} · ${x.num}</div>`:''}<h2>${full?lessonHeading(x):x.shortTitle||x.title}${full?'':' 자료 '+c.materials.length+'종'}</h2></div><div class="actions kit-actions">${folder(x.id)}${kit(c)}</div></div>
 <div class="resources">${c.materials.map(material).join('')}</div>
 ${full?link(c.routes.at(-1),'textlink prep-link',ic('box',17)+'준비물과 인쇄 수량 확인'):''}</section>`;
}
function library(){
 const q=location.hash.split('/')[1],idx=lessons.findIndex(x=>x.id===q);
 return `<div class="wrap library"><div class="short drive-heading"><div><h1>수업 자료실</h1><p>필요한 자료를 한 개씩 받거나 차시별로 묶어 내려받으세요.</p></div>${folder('all','전체 자료 폴더')}</div>
 <nav class="libnav" aria-label="차시별 자료"><a href="#library" ${idx<0?'aria-current="page"':''}>전체</a>
 ${lessons.map((x,i)=>`<a href="#library/${x.id}" ${idx===i?'aria-current="page"':''}><span>${chapters[i]}</span>${x.num}</a>`).join('')}</nav>
 ${idx<0?commonLibrary():''}
 ${lessons.map((x,i)=>{
 if(idx!==-1&&idx!==i)return '';
 if(i===0)return `<section class="opening-row" aria-labelledby="first-question-title">
 <div class="sheet-info">${peek('firstQuestion',1,`<img src="${src('firstQuestion')}" alt="나의 질문 활동지 미리보기" width="85" height="120" loading="lazy">`,'sheet-thumb')}
 <div><div class="eyebrow">${chapters[i]} · ${x.num} · ${x.title}</div>
 <h3 id="first-question-title">활동지 예시 · ${materials.firstQuestion.title}</h3><p>${materials.firstQuestion.desc}</p>
 <small>PDF · A4 1쪽</small></div></div>
 <div class="sheet-links">${worksheetActions()}${link('opening','textlink','1차시 수업 흐름 보기 '+ic('next',16))}</div>
 </section>`+(idx===0?filmLibrary():'');
 const c=courseInfo.find(y=>y.id===i);if(c)return materialsBlock(c,true);
 return `<div class="preparing"><div><div class="eyebrow">${chapters[i]} · ${x.num}</div><h3>${x.title}</h3><p>상세 자료 준비 중</p></div>${link(x.id,'btn outline','수업 개요 보기')}</div>`;
 }).join('')}</div>`
}
function setup(){
 const court=active.id===2,slide=active.materials[1];
 return `<section class="wrap prep"><div class="bar"><h2>우리 반 준비물</h2><button class="btn outline" id="print">${ic('print',18)}준비 목록 인쇄</button></div>
 <div class="calc"><div class="inputs"><label>학생 수 <input type="number" min="1" max="200" id="n-student" value="${pupils||24}"> 명</label>
 <label>모둠 수 <input type="number" min="1" max="100" id="n-group" value="${group||5}"> 모둠</label></div><p id="counts"></p></div>
 <div id="totals" aria-live="polite"></div>
 <div class="twocol tips">
 ${active.id===3?pledgePrep():court?`<div><h3>역할카드와 문답 쪽지</h3><p>역할카드는 단면 인쇄해 반으로 접거나 부채에 붙입니다. 5명은 1~5쪽, 6명은 친구 역할인 6쪽까지 사용합니다. 7쪽 문답 쪽지를 잘라 판사에게 건넵니다.</p></div><div><h3>두 번의 판단을 담을 족자</h3><p>두 가지 색 스티커나 색연필을 준비합니다. 접착메모지와 풀, 모둠별 족자 또는 A3 용지를 놓고, 부착 예시를 보며 저울과 판결문 자리를 정합니다.</p></div>`:
 `<div><h3>역할극 준비</h3><p>책이나 PPT로 사건을 읽습니다. 모둠에서 큐카드 3장을 나누어 보며 역할극을 하고, 학생들은 배움첩에 각 주장의 근거를 기록합니다.</p></div><div><h3>인간석과 질문 두루마리</h3><p>교실 의자 하나에 ‘인간석’이라고 붙입니다. 의장단은 질문패로 묻고, 인간석에 앉은 친구는 그때의 판단을 들려줍니다. 전지나 8절 도화지에 모둠의 질문을 남깁니다.</p></div>`}
 </div>
 <div class="actions">${active.id===3?peek(slide,23,ic('screen')+'교사용 시간 배분 · 23번','btn outline')+peek(slide,24,ic('screen')+'자료 배치 사진 · 24번','btn outline')+peek('panelHow',1,ic('zoom')+'병풍 제작 방법','btn outline'):`${peek(slide,materials[slide].count,ic('screen')+'교사용 숨김 화면 보기','btn outline')}
 <button class="btn outline" data-draw>${ic('shuffle')}${court?'판사 문답 쪽지':'질문패'} 뽑기</button>`}</div>
 ${materialsBlock(active,false)}</section>`;
}
function autoGroup(n,court){
 if(active?.id===3)return Math.max(1,Math.ceil(n/6));
 if(!court)return Math.max(1,Math.round(n/5));
 return Math.max(1,Math.ceil(n/6));
}
function calculate(){
 const n=$('#n-student'),g=$('#n-group'),court=active.id===2;
 pupils=n.valueAsNumber;group=g.valueAsNumber;
 const result=$('#totals'),count=$('#counts');
 if(!n.value||!g.value||!n.validity.valid||!g.validity.valid||group>pupils){
 count.textContent='학생 수와 모둠 수를 확인해 주세요.';result.innerHTML='';return;}
 const six=pupils-group*5,valid=pupils>=group*(court?5:4)&&pupils<=group*6;
 count.textContent=valid?(court?[group-six?'5명 모둠 '+(group-six)+'개':'',six?'6명 모둠 '+six+'개':''].filter(Boolean).join(' · '):'모둠당 '+(pupils%group?Math.floor(pupils/group)+'~':'')+Math.ceil(pupils/group)+'명'):'모둠당 '+(court?'5':'4')+'~6명을 권장합니다.';
 const friend=Math.max(0,Math.min(group,six));
 const data=active.id===3?pledgeSupplies():court?[
 ['workbook','역할카드','1~5쪽 모둠별 한 부, 6쪽 친구 카드 '+friend+'장',group*5+friend+'장',1],
 ['workbook','문답 쪽지','7쪽 · 모둠별 한 장씩 오리기',group+'장',7],
 ['workbook','책임 저울·판결문','8~9쪽 · 모둠별 한 장씩',group+'부 · '+group*2+'장',8],
 ['workbook','상황이해 강독본','10~11쪽 · 개인별 한 부씩',pupils+'부 · '+pupils*2+'장',10],
 ['','색 스티커','1인당 각 색 1개, 모둠별 색 표시 1개씩','색깔별 '+(pupils+group)+'개'],
 ['scroll','족자','가로형 두 가지 배치 예시 참고',group+'개',1]
 ]:[['book','학생용 배움첩','개인별 한 부, 단면 3장씩',pupils+'부 · '+pupils*3+'장',1],['cue','역할극 큐카드','개인별 한 부, 장면별 한 장씩',pupils+'부 · '+pupils*3+'장',1],['cards','질문패 8종','모둠별 8개, 한 쪽에 질문패 2개',group+'세트 · '+group*4+'장',1]];
 const rows=data.map(([k,t,z,y,n])=>`<div><strong>${t}</strong><span>${z}</span><b>${y}</b>${k?peek(k,n,ic('zoom',16)+'보기','btn outline'):'<span></span>'}</div>`).join('');
 result.innerHTML=rows+(court&&!valid?`<p class="hint">위 역할카드 수는 기본 다섯 역할을 기준으로 계산했습니다. 5명 미만인 모둠에서는 한 사람이 두 역할을 겸하고, 6명을 넘는 모둠에서는 역할을 나눠 읽어 주세요.</p>`:'');
}

let docKey,page,zoom=false,deck=[],cardNum=5,lastMode;
function viewDoc(k,n){
 docKey=k;page=n;let v=materials[k];zoom=false;lastMode='media';
 modal.className='docview';
 modal.innerHTML=`<div class="modalbar"><h2 id="doc-title">${v.title}</h2>${k==='activity'?'':get(k,'primary','받기')}<button class="icon" data-close aria-label="닫기">${ic('close',24)}</button></div>
 <div class="display"><button type="button" id="magnify" title="확대 또는 축소"><img id="doc-img" alt=""></button></div>
 <div class="controls"><button class="icon" data-move="-1" aria-label="이전 쪽">${ic('prev',22)}</button><label><select aria-label="페이지 선택" id="pageno">${Array.from({length:v.count},(_,i)=>`<option value="${i+1}">${v.ext==='hwpx'?'첫 쪽':v.ext==='png'?(k==='panelHow'?'제작 방법':'서첩'):v.ext==='gif'?'활동 장면':i+1+(v.ext==='pptx'?(i+1>(v.studentEnd||v.count-1)?'번 · 교사용':'번'):'쪽')}</option>`).join('')}</select>${v.ext==='pdf'?' / '+v.count:''}</label><button class="icon" data-move="1" aria-label="다음 쪽">${ic('next',22)}</button>
 <button type="button" id="enlarge" class="textlink">${ic('zoom',18)}<span>확대</span></button></div>
 <div class="mnote">${v.note} ${driveOpen(k)}</div>`;
 if(!modal.open)popup();showPage(n);
}
function popup(){document.body.classList.add('frozen');modal.showModal();modal.querySelector('[data-close]').focus({preventScroll:true});}
modal.addEventListener('close',()=>{if($('#cinema').hidden)document.body.classList.remove('frozen');const viewed=$('#doc-img');if(viewed)shapeObserver.unobserve(viewed);lastMode=null});
function showPage(n){
 let v=materials[docKey];if(n<1||n>v.count)return;page=n;
 const img=$('#doc-img');showPicture(img,src(docKey,page));img.alt=v.title+' '+n+(v.ext==='pptx'?'번':'쪽');
 updateScene(img,docKey,n);
 if(docKey==='stories')$('.mnote').innerHTML=n+'쪽 · '+storyTitles[n-1]+'　'+v.note+' '+driveOpen(docKey);
 $('#pageno').value=page; $('[data-move="-1"]').disabled=n<=1;$('[data-move="1"]').disabled=n>=v.count;
 if (v.count===1)modal.querySelectorAll('[data-move]').forEach(b=>b.hidden=true);
 $('.display').scrollTo(0,0);
}
function showCard(id){
 const judge=active.id===2,cards=judge?courtslips:prompts,type=judge?'문답 쪽지':'질문패';
 if(id===undefined){
 if(deck.length===0){deck=cards.map((v,i)=>i);for(let k=deck.length-1;k>0;k--){const pick=Math.floor(Math.random()*(k+1));[deck[k],deck[pick]]=[deck[pick],deck[k]]}if(deck.at(-1)===cardNum)deck.reverse();}
 cardNum=deck.pop();
 }else{cardNum=id;deck=deck.filter(i=>i!==id)}
 lastMode='draw';modal.className='cardview';
 modal.innerHTML=`<div class="modalbar"><h2 id="doc-title">${judge?'서당 법정 · 문답 쪽지':'인간석 문답 · 질문패'}</h2><button class="icon" data-close aria-label="닫기">${ic('close',23)}</button></div><div class="cardpage">
 <div class="qcard" aria-live="polite"><span class="eyebrow">${judge?'판사':'AI 의장단'} · ${type} ${cardNum+1}</span><p>${cards[cardNum][0]}</p><strong>${cards[cardNum][1]}</strong></div>
 <div class="numbers">${cards.map((_,i)=>`<button data-card="${i}" aria-label="${type} ${i+1}" aria-pressed="${i===cardNum}">${i+1}</button>`).join('')}</div>
 <button class="btn primary" data-draw>${ic('shuffle')}${deck.length?'다른 '+type+' 뽑기':'다시 섞어 뽑기'}</button></div>`;
 if(!modal.open)popup();else modal.querySelector(id===undefined?'[data-draw]':'[data-card="'+id+'"]').focus({preventScroll:true})
}
function menu(open){$('#choices').hidden=!open;$('#courses-button').setAttribute('aria-expanded',String(open));}
function render(){
 const k=location.hash.slice(1).split('/')[0];
 if(k==='main'){main.focus();return}
 const last=state;
 state=['opening','trial','pledge','courses','library',...learning].includes(k)?k:'home';
 if(modal.open)modal.close();
 shapeObserver.disconnect();
 const before=active;
 active=courseInfo.find(c=>c.routes.includes(state))||null;
 if(active&&before!==active)group=autoGroup(pupils||24,active.id===2);
 header();
 const other=lessons.findIndex(l=>l.id===state);
 main.innerHTML=state==='library'?library():active?courseView():other>=0?outline(other):home();
 main.querySelectorAll('img[data-packed]:not(#stage-slide)').forEach(img=>showPicture(img,img.dataset.packed));
 document.title=(['home','courses'].includes(state)?'학교 수업 안내':state==='library'?'수업 자료실':other>=0?lessons[other].title:state==='pledge-flow'?'4차시 · '+lessons[3].title:state.endsWith('setup')?'수업 준비':state.endsWith('second')?'2차시 · 서책':'3차시 · 시비')+' | AI윤리, 서당을 만나다';
 if($('#stage-slide'))stepPreview(+$('#stage-slide').parentElement.dataset.page);
 if(state.endsWith('setup'))calculate();
 if(welcomed)main.focus({preventScroll:true});welcomed=true;
 if(state==='courses')$('#courses').scrollIntoView();
 else if(active&&active.routes.slice(1,3).includes(state)&&last===state) $('.subnav').scrollIntoView();
 else window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!e.target.closest('.menu')||e.target.closest('#choices a'))menu(false);
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)modal.close();}
 if(!el)return;
 const d=el.dataset;
 if(el.id==='courses-button'){menu($('#choices').hidden);return;}
 if(el.matches('a[href^="#"]')&&el.hash===location.hash&&!e.ctrlKey&&!e.metaKey){e.preventDefault();render();return;}
 if('lessonKit'in d){lessonZip(el);return;}
 if('preview'in d){viewDoc(d.preview,+d.page);return;}
 if('close'in d)modal.close();
 if('move'in d)showPage(page+Number(d.move));
 if(el.id==='magnify'||el.id==='enlarge'){
  zoom=!zoom;$('.display').classList.toggle('zoomed',zoom);$('#enlarge span').textContent=zoom?'축소':'확대';
  $('.display').scrollTo(0,0);
 }
 if('slide'in d)stepPreview(Number($('#stage-slide').parentElement.dataset.page)+Number(d.slide));
 if('draw'in d){if(!modal.open)deck=[];showCard();}
 if('card'in d)showCard(+d.card);
 if(el.id==='print')window.print();
});
document.addEventListener('input',e=>{
 if(e.target.id==='pageno')showPage(+e.target.value);
 if(e.target.id==='slide-label')stepPreview(+e.target.value);
 if(e.target.id==='n-student'||e.target.id==='n-group'){
 if(e.target.id==='n-student'&&e.target.validity.valid&&e.target.value)$('#n-group').value=autoGroup(+e.target.value,active.id===2);
 calculate();
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('#choices').hidden){menu(false);$('#courses-button').focus();}
 if(modal.open&&lastMode==='media'&&e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPage(page+(e.key==='ArrowLeft'?-1:1))}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.menu')&&$('#choices'))menu(false);});
window.addEventListener('hashchange',render);
if('scrollRestoration'in history)history.scrollRestoration='manual';
render();
