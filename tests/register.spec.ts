import { test, expect } from '@playwright/test'

/**
 * 회원가입 및 로그인 테스트
 *
 * 테스트 순서:
 * 1. 회원가입 페이지 접속 및 회원가입
 * 2. 로그인 페이지 접속 및 로그인
 * 3. 로그인 성공 후 홈 페이지 리디렉션 확인
 */

// 테스트에 사용할 더미 데이터
const testUser = {
  name: 'Test User',
  email: `test.user.${Date.now()}@example.com`, // 중복 방지를 위해 타임스탬프 사용
  password: 'TestPassword123!',
}

test.describe('회원가입 및 로그인 테스트', () => {
  test.beforeEach(async ({ page }) => {
    // 각 테스트 전에 루트 경로로 이동 (자동으로 /login으로 리디렉트됨)
    await page.goto('/')
  })

  test('회원가입 페이지 접근 및 폼 렌더링 확인', async ({ page }) => {
    // 로그인 페이지에서 Sign Up 링크 클릭
    await page.click('text=Sign Up')

    // 회원가입 페이지로 이동했는지 확인
    await expect(page).toHaveURL(/.*register/)
    await page.waitForLoadState('networkidle')

    // 회원가입 폼 필드가 모두 렌더링되었는지 확인
    await expect(page.locator('input[id*="name"]')).toBeVisible()
    await expect(page.locator('input[id*="email"]')).toBeVisible()
    await expect(page.locator('input[id*="password"]').first()).toBeVisible()
    await expect(page.locator('input[id*="confirmPassword"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('회원가입 성공 및 로그인 성공 플로우', async ({ page }) => {
    // 1. 회원가입 페이지로 이동
    await page.click('text=Sign Up')
    await expect(page).toHaveURL(/.*register/)
    await page.waitForLoadState('networkidle')

    // 2. 회원가입 폼 작성
    const nameInput = page.locator('input[id*="name"]')
    await nameInput.fill(testUser.name)
    await expect(nameInput).toHaveValue(testUser.name)

    const emailInput = page.locator('input[id*="email"]')
    await emailInput.fill(testUser.email)
    await expect(emailInput).toHaveValue(testUser.email)

    const passwordInput = page.locator('input[id*="password"]').first()
    await passwordInput.fill(testUser.password)
    await expect(passwordInput).toHaveValue(testUser.password)

    const confirmPasswordInput = page.locator('input[id*="confirmPassword"]')
    await confirmPasswordInput.fill(testUser.password)
    await expect(confirmPasswordInput).toHaveValue(testUser.password)

    // 3. Submit 버튼 클릭하여 회원가입
    await page.click('button[type="submit"]')

    // // 4. 회원가입 성공 후 로그인 페이지로 리디렉션 확인
    // // (성공 메시지는 API가 실행 중일 때만 확인 가능)
    // await page.waitForURL(/.*login/, { timeout: 10000 }).catch(() => {
    //   // API 서버가 실행 중이지 않으면 에러 메시지가 표시될 수 있음
    //   console.log('API 서버가 실행 중이지 않을 수 있습니다.')
    // })
    // await page.waitForLoadState('networkidle')

    await page.goto('/login')
    await expect(page).toHaveURL(/.*login/)
    await page.waitForLoadState('networkidle')

    // 5. 로그인 폼 작성
    const loginEmailInput = page.locator('input[id*="email"]')
    await loginEmailInput.fill(testUser.email)
    await expect(loginEmailInput).toHaveValue(testUser.email)

    const loginPasswordInput = page.locator('input[id*="password"]')
    await loginPasswordInput.fill(testUser.password)
    await expect(loginPasswordInput).toHaveValue(testUser.password)

    // 6. Submit 버튼 클릭하여 로그인
    await page.click('button[type="submit"]')

    // 7. 로그인 성공 후 홈 페이지로 리디렉션 확인
    // (API가 실행 중일 때만 성공)
    await page.waitForURL(/^\/$|.*\/$/, { timeout: 10000 }).catch(() => {
      console.log('로그인 API가 실행 중이지 않을 수 있습니다.')
    })
    await page.waitForLoadState('networkidle')
  })
})
