export interface Template {
  id: number;
  text: string;
  placeholders: string[];
}

export const TEMPLATES: Template[] = [
  { id: 1, text: '{xxx} 오늘 {yy} 많이 된다.', placeholders: ['이름', '운동'] },
  { id: 2, text: '{xxx} 오늘 잘 때 생각 날거야.', placeholders: ['이름'] },
  { id: 3, text: '{xxx} 지금 스트레스 되게 많이 받는다.', placeholders: ['이름'] },
  { id: 4, text: '{xxx} 이런 스트레스 필요하다.', placeholders: ['이름'] },
  { id: 5, text: '{xxx} 쉬어도 되는데 아무도 안쉬긴 해 어떻게 해?', placeholders: ['이름'] },
  { id: 6, text: '{xxx} 굿 파트너', placeholders: ['이름'] },
  { id: 7, text: '{xxx} 스트롱 스트롱', placeholders: ['이름'] },
  { id: 8, text: '아유~ {xxx} 대화가 된다~ 대화가 돼', placeholders: ['이름'] },
  { id: 9, text: '{xxx} 그냥 편하게 살자 적당히 하면 그게 최고다 그게', placeholders: ['이름'] },
  { id: 10, text: '{custom}', placeholders: ['자유 입력'] },
];

export const SEO_CONTENT = `
  대한민국 최고의 격투기 선수이자 예능인 김동현님의 유쾌한 밈을 생성해보세요. 
  '오늘 운동 많이 된다', '잘 때 생각날 거야', '스트레스 필요하다' 등 김동현 선수의 명대사를 활용한 밈 생성 도구입니다.
  본 서비스는 사용자가 직접 텍스트를 입력하여 이미지를 합성할 수 있는 기능을 제공하며, 
  생성된 이미지는 자유롭게 다운로드하거나 공유할 수 있습니다. 
  김동현 밈 생성기를 통해 친구들과 즐거운 대화를 나눠보세요.
  종합격투기 레전드 매미킴의 다양한 표정과 상황을 나만의 밈으로 재탄생시킬 수 있습니다.
  운동 자극 밈, 스트레스 밈, 동료를 위한 굿 파트너 밈 등 다양한 템플릿을 경험해보세요.
  우리는 좋은 밈 생성 경험을 제공하기 위해 노력하고 있으며, 지속적으로 새로운 템플릿과 기능을 업데이트하고 있습니다.
  기술적으로는 React 19와 TypeScript를 사용하여 안정적이고 빠른 웹 환경을 구축했습니다.
  추가로 몇 가지 기술 블로그 내용이 공유되어 있습니다.
`;

export const PRIVACY_POLICY = `
  개인정보처리방침
  
  본 사이트는 사용자의 개인정보를 수집하지 않습니다. 
  사용자가 업로드하는 이미지는 브라우저 내에서만 처리되며 서버로 전송되지 않습니다.
  단, 구글 애드센스와 같은 타사 광고 서비스를 통해 쿠키가 사용될 수 있습니다.
  광고주는 사용자의 관심사에 맞는 광고를 제공하기 위해 정보를 수집할 수 있습니다.
`;

export const TERMS_OF_SERVICE = `
  이용약관
  
  1. 본 서비스는 무료로 제공되는 밈 생성 도구입니다.
  2. 생성된 이미지의 저작권 및 사용 책임은 사용자에게 있습니다.
  3. 타인의 명예를 훼손하거나 부적절한 용도로 사용하는 것을 금지합니다.
  4. 본 서비스는 생성된 이미지를 별도로 저장하거나 보유하지 않습니다.
`;

export const ABOUT_CONTENT = `
  사이트 소개
  
  '오늘 밈 많이 된다~'는 김동현 선수의 팬들을 위한 밈 생성기입니다.
  다양한 예능 프로그램에서 보여준 김동현 선수의 매력적인 순간들을 자막과 함께 밈으로 만들 수 있습니다.
  Vite와 React를 기반으로 제작된 정적 사이트로, 빠르고 간편하게 이용 가능합니다.
`;

export const TECH_BLOG_CONTENT = [
  {
    title: "Kotlin Coroutines: 비동기 프로그래밍의 패러다임 시프트",
    sections: [
      {
        type: "text",
        content: "Kotlin Coroutines는 JVM에서 비동기 및 논블로킹 프로그래밍을 구현하는 현대적이고 효율적인 방법입니다. 전통적인 스레드 기반 방식에 비해 매우 적은 오버헤드로 수천 개의 코루틴을 실행할 수 있습니다."
      },
      {
        type: "code",
        language: "kotlin",
        content: `fun main() = runBlocking {
    repeat(100_000) { // 10만 개의 코루틴 실행
        launch {
            delay(1000L)
            print(".")
        }
    }
}`
      },
      {
        type: "text",
        content: "위 코드는 10만 개의 코루틴을 생성하지만, 실제 OS 스레드는 아주 적은 수만 사용합니다. 이는 코루틴이 '중단 가능(Suspending)'하기 때문입니다. 비즈니스 로직에서 네트워크 호출이나 DB 쿼리를 기다리는 동안 스레드를 점유하지 않고 반납하여 다른 작업을 수행할 수 있게 합니다."
      }
    ]
  },
  {
    title: "DDD(Domain-Driven Design)와 헥사고날 아키텍처의 결합",
    sections: [
      {
        type: "text",
        content: "복잡한 비즈니스 요구사항을 가진 소프트웨어를 개발할 때, 기술적인 세부 사항(DB, UI, 외부 API)보다 도메인 로직을 중심에 두는 것이 중요합니다. 헥사고날 아키텍처는 이를 물리적으로 강제하는 구조를 제공합니다."
      },
      {
        type: "code",
        language: "kotlin",
        content: `// Domain Entity
class Member(
    val id: Long,
    var name: String,
    var status: MemberStatus
) {
    fun activate() {
        if (status == MemberStatus.PENDING) {
            status = MemberStatus.ACTIVE
        }
    }
}

// Domain Service (Port)
interface MemberRepository {
    fun findById(id: Long): Member?
    fun save(member: Member)
}`
      },
      {
        type: "text",
        content: "도메인 레이어는 순수하게 코틀린/자바 코드로만 작성되며, 어떤 프레임워크나 외부 라이브러리에도 의존하지 않습니다. 인프라 레이어(Persistence, Web)는 포트를 통해 도메인 레이어와 통신합니다. 이러한 구조는 비즈니스 로직의 응집도를 높이고 외부 변경에 유연하게 대처할 수 있게 합니다."
      }
    ]
  },
  {
    title: "Spring Boot에서 Clean Architecture 구현하기",
    sections: [
      {
        type: "text",
        content: "스프링 부트 환경에서 헥사고날 아키텍처를 구현할 때는 멀티 모듈 구성을 추천합니다. core-domain, application-service, infrastructure-persistence, infrastructure-web 등으로 모듈을 나누어 의존성 방향을 한 방향으로 관리할 수 있습니다."
      },
      {
        type: "code",
        language: "kotlin",
        content: `@Service
class MemberActivationService(
    private val memberLoadPort: MemberLoadPort,
    private val memberUpdatePort: MemberUpdatePort
) : MemberActivationUseCase {
    @Transactional
    override fun activate(memberId: Long) {
        val member = memberLoadPort.loadMember(memberId)
            ?: throw MemberNotFoundException()
        member.activate()
        memberUpdatePort.updateMember(member)
    }
}`
      },
      {
        type: "text",
        content: "서비스 레이어(Application)는 유즈케이스 인터페이스를 구현하며, 포트(Interface)를 통해 외부와 소통합니다. 실제 구현체(Adapter)는 인프라 레이어에서 정의됩니다. 이는 테스트 시에 Mock을 활용하기 매우 용이한 구조를 만들어줍니다."
      }
    ]
  }
];
